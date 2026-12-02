// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = M.HT;

export const PAGES = [
  {
    kicker: "5장", title: "결합분포", sub: "두 변수를 동시에",
    body: `
      <p class="lede">1888년 프랜시스 골턴은 팔뚝 길이와 키를 측정하다가 두 측정값이 얼마나 함께 움직이는지를 하나의 수로 나타냈습니다. 그는 이를 “공관계(co-relation)”라고 불렀고, 우리는 <b>상관</b>이라고 부릅니다.</p>
      <p>그림의 빨간 점 하나하나는 쌍 (X, Y)를 한 번 뽑은 것입니다. X와 Y는 각각 표준정규분포를 따르며, 달라지는 것은 둘이 얼마나 엮여 있는가입니다. ρ = 0.9에서는 구름이 오르는 가느다란 띠이고, 0에서는 둥글며, −0.9에서는 내려갑니다.</p>
      <p>변수를 하나씩만 보면 이 차이를 알 수 없습니다. 어느 장면에서나 X만, Y만 보면 분포가 같습니다. 다른 것은 둘의 <b>결합분포</b>입니다.</p>
      <p>이 챕터에서는 결합분포, 주변분포, 조건부분포로 확률변수의 쌍을 설명하고, 공분산과 상관계수로 둘이 얼마나 함께 움직이는지 재며, 합성곱으로 둘을 더하고, 먼저 둘 중 하나를 조건으로 삼아 평균과 분산을 계산합니다.</p>
    `,
    cam: { target: [ST.cloud + 0.4, 3.4, 0], az: -8, el: 6, dist: 40 }, lit: 'points', look: {}, scene: 'cloud',
    fig: "−0.9에서 0.9까지의 상관",
  },
  {
    kicker: '5.1', title: "결합분포와 주변분포", sub: "모든 쌍의 표",
    body: `
      <p class="lede">두 이산확률변수의 <b>결합 PMF</b>는 값의 모든 쌍에 대해 <i>p</i>(<i>x</i>, <i>y</i>) = P(X = <i>x</i>, Y = <i>y</i>)입니다. 음수가 되지 않으며 모든 쌍에 대해 더하면 1입니다.</p>
      <p>주사위 두 개를 던집니다. L을 작은 수, H를 큰 수라고 합시다. (3, 3)처럼 L = H인 쌍은 한 가지 결과에서 나오므로 확률이 1/36입니다. (2, 5)처럼 L &lt; H인 쌍은 (2, 5)와 (5, 2)의 두 가지 결과에서 나오므로 2/36입니다. L &gt; H인 쌍은 불가능합니다. 그림은 그 표의 각 칸 위에 막대를 세웁니다.</p>
      <p>한 변수의 <b>주변</b> PMF는 결합 PMF를 다른 변수에 대해 더해서 구합니다.</p>
      <div class="eq">${tex(String.raw`P(H = j) = \sum_i P(L = i, H = j) = \frac{2j - 1}{36}, \qquad P(L = i) = \frac{13 - 2i}{36}`)}</div>
      <p>각 열을 따라 더하면 뒤쪽의 파란 막대가 되고, 각 행을 따라 더하면 옆쪽의 파란 막대가 됩니다. 큰 주사위는 높은 쪽으로 기울어 E(H) = 161/36 = ${f(M.EH, 3)}이고, 작은 주사위는 낮은 쪽으로 기울어 E(L) = 91/36 = ${f(M.EL, 3)}입니다. 둘의 합은 7인데, L + H가 두 주사위의 합이기 때문입니다.</p>
      <p>연속인 X와 Y에서는 결합 PDF <i>f</i>(<i>x</i>, <i>y</i>)가 곡면 아래의 부피로 확률을 주고, 주변 PDF는 다른 변수를 적분해서 없앱니다. <i>f</i><sub>X</sub>(<i>x</i>) = ∫ <i>f</i>(<i>x</i>, <i>y</i>) <i>dy</i>.</p>
    `,
    cam: { target: [ST.grid + 2.4, 1.6, 0.4], az: -12, el: 26, dist: 44 }, lit: 'margH', look: {}, scene: 'grid',
    fig: "두 주사위 중 작은 수와 큰 수",
  },
  {
    kicker: '5.2', title: "조건부분포와 독립", sub: "한 변수, 다른 변수가 주어졌을 때",
    body: `
      <p class="lede">한 변수의 값을 고정하고 다른 변수를 봅니다. L = <i>i</i>가 주어졌을 때 H의 <b>조건부 PMF</b>는 결합 표의 한 조각을 합이 1이 되도록 비율을 맞춘 것입니다.</p>
      <div class="eq">${tex(String.raw`P(H = j \mid L = i) = \frac{P(L = i, H = j)}{P(L = i)}`)}</div>
      <p>그림의 빨간 조각은 L = 1부터 6까지 차례로 움직이고, 오른쪽 판은 그것을 P(L = <i>i</i>)로 나눈 값을 보여 줍니다. L = 2일 때 H는 확률 1/9로 2이고, 3부터 6까지는 각각 확률 2/9이므로 E(H | L = 2) = ${f(M.E_H_GIVEN_L[1], 3)}입니다. L = 6이면 H는 반드시 6입니다.</p>
      <p>모든 쌍에서 결합 PMF가 주변 PMF의 곱이면 X와 Y는 <b>독립</b>입니다.</p>
      <div class="eq">${tex(String.raw`P(X = x, Y = y) = P(X = x)\,P(Y = y)`)}</div>
      <p>같은 말로, X가 주어졌을 때 Y의 모든 조건부분포가 Y의 주변분포와 같습니다. X를 알아도 Y에 대해 아무것도 알 수 없습니다. L과 H는 이 조건을 만족하지 않습니다. P(L = 6, H = 1) = 0이지만 P(L = 6) P(H = 1) = (1/36)(1/36)은 0이 아닙니다. 두 주사위 자체는 독립이지만, 그 작은 수와 큰 수는 독립이 아닙니다.</p>
      <p>독립을 확인할 때는 곱의 법칙이 깨지는 값의 쌍이 하나만 있어도 독립이 아니라고 말할 수 있습니다. 독립임을 증명하려면 그 법칙이 모든 곳에서 성립하거나, 변수가 만들어진 방식(따로 던진 주사위나 서로 다른 사람 같은)에서 따라 나와야 합니다.</p>
    `,
    cam: { target: [ST.grid + 3.4, 1.8, 0.4], az: -8, el: 22, dist: 42 }, lit: 'slice', look: {}, scene: 'grid',
    fig: "결합 PMF의 한 조각, 비율을 맞춤",
  },
  {
    kicker: '5.3', title: "공분산과 상관계수", sub: "두 변수가 함께 움직이는 방식",
    body: `
      <p class="lede">X와 Y의 <b>공분산</b>은 둘이 함께 평균보다 높아지는 경향이 있는지를 재는 값입니다.</p>
      <div class="eq">${tex(String.raw`\operatorname{Cov}(X, Y) = E\big[(X - EX)(Y - EY)\big] = E(XY) - E(X)E(Y)`)}</div>
      <p>크기가 단위에 따라 달라지므로 <b>상관계수</b> Corr(X, Y) = Cov(X, Y)/(SD(X) SD(Y))로 비율을 맞추며, 이 값은 항상 −1과 1 사이에 있습니다. Y가 X의 정확한 일차함수일 때만 ±1입니다.</p>
      <p>두 주사위 중 작은 수와 큰 수에서 L·H는 두 주사위의 곱이므로 E(LH) = 3.5² = ${f(M.ELH, 2)}입니다. 따라서 Cov(L, H) = ${f(M.ELH, 2)} − ${f(M.EL, 4)} × ${f(M.EH, 4)} = ${f(M.COV_LH, 4)}이고, Var(L) = Var(H) = ${f(M.VL, 4)}이므로 Corr(L, H) = 35/73 = ${f(M.CORR_LH, 3)}입니다.</p>
      <p>합의 분산을 구할 때 공분산이 필요합니다.</p>
      <div class="eq">${tex(String.raw`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2\operatorname{Cov}(X, Y)`)}</div>
      <p>그림의 표준정규분포 쌍에서는 2 + 2ρ이고, 오른쪽의 직선입니다. 형제자매 두 사람의 키가 각각 표준편차 ${HT.sx}인치이고 상관계수가 ${HT.r}이면(가상의 수) Var(X + Y) = ${M.VAR_SUM_HT}, Var(X − Y) = ${M.VAR_DIFF_HT}입니다. 둘이 함께 움직이기 때문에 차는 덜 변합니다.</p>
      <p>독립인 변수는 공분산이 0이지만, 그 역은 성립하지 않습니다. Z ~ N(0, 1)이면 Cov(Z, Z²) = E(Z³) = 0이지만 Z²은 Z의 함수입니다.</p>
    `,
    cam: { target: [ST.cloud + 0.8, 3.2, 0], az: 0, el: 3, dist: 40 }, lit: 'varsum', look: {}, scene: 'cloud',
    fig: "구름, 그리고 합의 분산",
  },
  {
    kicker: '5.4', title: "합과 합성곱", sub: "X + Y의 분포",
    body: `
      <p class="lede">X와 Y가 독립이면 합 T = X + Y의 분포는 <b>합성곱</b>입니다. <i>t</i>를 <i>x</i> + (<i>t</i> − <i>x</i>)로 나누는 방법마다 두 확률을 곱하고 모두 더합니다.</p>
      <div class="eq">${tex(String.raw`P(T = t) = \sum_x P(X = x)\,P(Y = t - x), \qquad f_T(t) = \int f_X(x)\,f_Y(t - x)\,dx`)}</div>
      <p>독립인 Unif(0, 1) 두 개를 생각합시다. 쌍 (U<sub>1</sub>, U<sub>2</sub>)는 단위 정사각형 위에 고르게 퍼져 있으므로 P(T ≤ <i>t</i>)는 직선 <i>u</i><sub>1</sub> + <i>u</i><sub>2</sub> = <i>t</i> 아래에 있는 정사각형의 넓이입니다. <i>t</i> ≤ 1이면 그것은 넓이가 <i>t</i>²/2인 삼각형이고, <i>t</i> ≥ 1이면 모서리 하나를 뺀 전부, 즉 1 − (2 − <i>t</i>)²/2입니다.</p>
      <p>그 도함수는 1에서 정점에 오르는 <b>삼각형</b> 밀도입니다. 평평한 밀도 두 개를 더하면 천막 모양이 됩니다. P(T ≤ 0.5) = ${f(M.P_T_LE_HALF, 3)}이고 P(T ≤ 1.5) = ${f(M.P_T_LE_1_5, 3)}입니다. 그림에서는 직선이 정사각형을 가로질러 움직이고, 그 아래의 빨간 쌍들이 오른쪽의 넓이에 더해집니다.</p>
      <p>어떤 분포족은 독립인 구성원끼리 더해도 같은 족에 남습니다. Pois(λ) + Pois(μ)는 Pois(λ + μ)이고, Bin(<i>n</i>, <i>p</i>) + Bin(<i>m</i>, <i>p</i>)는 Bin(<i>n</i> + <i>m</i>, <i>p</i>)이며, N(μ<sub>1</sub>, σ<sub>1</sub>²) + N(μ<sub>2</sub>, σ<sub>2</sub>²)는 N(μ<sub>1</sub> + μ<sub>2</sub>, σ<sub>1</sub>² + σ<sub>2</sub>²)입니다. 균등분포를 하나 더 더하면 천막이 이차식 세 조각으로 둥글어지고, 계속 더하면 모양이 정규분포로 향합니다(6장).</p>
    `,
    cam: { target: [ST.conv - 0.3, 3.2, 0], az: 0, el: 3, dist: 46 }, lit: 'tarea', look: {}, scene: 'conv',
    fig: "균등분포 둘이 삼각형을 만든다",
  },
  {
    kicker: '5.5', title: "조건부기댓값", sub: "아담의 법칙과 이브의 법칙",
    body: `
      <p class="lede">E(Y | X)는 X를 알고 난 뒤의 Y의 평균입니다. 그 자체가 X의 함수인 확률변수입니다. 이것을 X에 대해 평균하면 전체 평균이 다시 나옵니다. <b>아담의 법칙</b>, E(Y) = E(E(Y | X)).</p>
      <p>주사위를 던져 X를 얻고 공정한 동전을 X번 던집니다. Y를 앞면의 수라고 합시다. X = <i>x</i>가 주어지면 Y는 Bin(<i>x</i>, 1/2)이므로 E(Y | X) = X/2이며, 그림의 빨간 표시가 그것입니다. 그러면</p>
      <div class="eq">${tex(String.raw`E(Y) = E\!\left(\frac{X}{2}\right) = \frac{3.5}{2} = ${f(M.E_Y, 2)}`)}</div>
      <p>분산은 둘로 나뉩니다. <b>이브의 법칙</b>: X의 각 값 안에서의 평균적인 흩어짐에 값들 사이 평균의 흩어짐을 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \operatorname{Var}(Y) &= E\big(\operatorname{Var}(Y \mid X)\big) + \operatorname{Var}\big(E(Y \mid X)\big) \\ &= E\!\left(\frac{X}{4}\right) + \operatorname{Var}\!\left(\frac{X}{2}\right) = ${f(M.E_VAR, 3)} + ${f(M.VAR_E, 3)} = ${f(M.VAR_Y, 3)} \end{aligned}`)}</div>
      <p>Var(Y | X) = X/4는 이항분포의 분산 <i>np</i>(1 − <i>p</i>)이고, Var(X/2) = (35/12)/4입니다. 파란 점은 지금까지의 시행이고 파란 선은 그 평균으로, 점선으로 표시된 ${f(M.E_Y, 2)} 수준에 가까워집니다.</p>
      <p>전확률 법칙으로 Y의 PMF를 구해도 같은 답이 나오지만, 여섯 항의 합이 일곱 번 필요합니다. 가장 알고 싶은 것을 조건으로 삼는 것이 평균을 구하는 가장 짧은 길인 경우가 많습니다.</p>
    `,
    cam: { target: [ST.adam - 1.2, 3.8, 0], az: 0, el: 3, dist: 38 }, lit: 'condmean', look: {}, scene: 'adam',
    fig: "주사위 하나, 그다음 그 수만큼의 동전",
  },
];

export const PLATES = {
  // 5.1, 5.2
  floor: { text: "두 주사위의 같은 확률인 36가지 결과를 작은 수와 큰 수로 묶음.", facts: () => [["L = H인 칸", '6'], ["L < H인 칸", '15']] },
  joint: { text: "L과 H의 결합 PMF. 막대의 합은 1입니다.", facts: () => [['P(L = H = 3)', '1/36'], ['P(L = 2, H = 5)', '2/36'], ['P(L = 5, H = 2)', '0']] },
  slice: { text: "결합 PMF의 한 행: L = i인 쌍.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(L = i)', `${13 - 2 * i}/36`]]; } },
  margH: { text: "H, 큰 주사위의 주변 PMF: 각 열을 더한 값.", facts: () => [['P(H = 6)', '11/36'], ['P(H = 1)', '1/36'], ['E(H)', f(M.EH, 4)]] },
  margL: { text: "L, 작은 주사위의 주변 PMF: 각 행을 더한 값.", facts: () => [['P(L = 1)', '11/36'], ['P(L = 6)', '1/36'], ['E(L)', f(M.EL, 4)]] },
  cond: { text: "L = i가 주어졌을 때 H의 조건부 PMF: 그 조각을 P(L = i)로 나눈 값. 합은 1입니다.", facts: s => { const i = M.sliceOf(M.clk(s, 'grid')) + 1; return [['L', `${i}`], ['P(H = i | L = i)', f(M.condH(i)[i - 1], 3)], ['E(H | L = i)', f(M.E_H_GIVEN_L[i - 1], 3)]]; } },
  // 5.3
  points: { text: "표준 이변량 정규분포 쌍의 추출: X = Z₁, Y = ρZ₁ + √(1 − ρ²) Z₂.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ["표본 r", f(M.corrOf(r), 3)]]; } },
  rhoLine: { text: "직선 y = ρx. 이 쌍에서 E(Y | X = x) = ρx: 회귀직선입니다.", facts: s => [['slope', f(M.rhoAt(M.clk(s, 'cloud')), 2)]] },
  varsum: { text: "Var(X + Y) = 1 + 1 + 2ρ. 양의 상관은 분산을 더하고, 음의 상관은 덜어 냅니다.", facts: s => { const r = M.rhoAt(M.clk(s, 'cloud')); return [['ρ', f(r, 2)], ['Var(X + Y)', f(2 + 2 * r, 2)], ['Var(X − Y)', f(2 - 2 * r, 2)]]; } },
  // 5.4
  pairs: { text: "Unif(0, 1)의 독립인 쌍 400개: U₁ + U₂ ≤ t이면 빨간색.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["직선 아래의 비율", f(M.belowShare(t), 3)]]; } },
  tline: { text: "직선 u₁ + u₂ = t. 그 아래에 있는 정사각형의 넓이가 P(T ≤ t)입니다.", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ["아래쪽 넓이", f(M.triCdf(t), 3)]]; } },
  tri: { text: "T = U₁ + U₂의 밀도: t ≤ 1에서는 t, 그다음에는 2 − t.", facts: () => [['peak', "f(1) = 1"], ['E(T)', '1'], ['Var(T)', '1/6']] },
  tarea: { text: "t까지 삼각형 아래의 넓이: P(T ≤ t).", facts: s => { const t = M.tAt(M.clk(s, 'conv')); return [['t', f(t, 2)], ['P(T ≤ t)', f(M.triCdf(t), 4)]]; } },
  // 5.5
  trials: { text: "각 시행: 주사위를 던지고, 그 수만큼 동전을 던져 앞면을 셉니다.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ["Y의 평균", f(M.meanY(k), 3)]]; } },
  condmean: { text: "X = x가 주어지면 Y는 Bin(x, 1/2)이고 평균은 x/2입니다.", facts: () => [['E(Y | X = 1)', '0.5'], ['E(Y | X = 6)', '3'], ['Var(Y | X = x)', 'x/4']] },
  mean: { text: "E(Y) = E(X/2) = 1.75, 아담의 법칙에 따라.", facts: () => [['E(Y)', f(M.E_Y, 2)], ['Var(Y)', f(M.VAR_Y, 4)]] },
  avg: { text: "지금까지의 시행에서 앞면의 평균 개수.", facts: s => { const k = M.trialAt(M.clk(s, 'adam')); return [['trials', `${k}`], ['average', f(M.meanY(k), 3)]]; } },
  coins: { text: "이번 시행: 주사위와 그 수만큼의 동전. 빨간 동전은 앞면이 나왔습니다.", facts: s => { const t = M.TRIALS[M.trialAt(M.clk(s, 'adam')) - 1]; return [['X', `${t.x}`], ['Y', `${t.y}`]]; } },
};
