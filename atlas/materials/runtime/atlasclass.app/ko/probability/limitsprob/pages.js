// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.APX;

export const PAGES = [
  {
    kicker: "6단원", title: "부등식과 극한 정리", sub: "평균이 안정되고 합이 정규분포를 따르는 이유",
    body: `
      <p class="lede">주사위 하나를 던지면 모든 눈이 같은 확률입니다. 분포는 평평합니다. 두 개를 더하면 천막 모양이 됩니다. 다섯 개, 열 개, 서른 개를 더하면 모양이 분명해집니다. 주사위에는 종 모양인 것이 하나도 없는데도 종 모양 곡선입니다.</p>
      <p>그림은 주사위 <i>n</i>개의 합의 정확한 분포를 평균 0, 표준편차 1이 되도록 옮기고 늘려서 빨간 표준정규분포 밀도와 비교해 보여 줍니다. <i>n</i> = 5에서는 둘을 구별하기 어렵습니다.</p>
      <p>이것이 <b>중심극한정리</b>이며, 작고 독립인 조각이 많이 더해지는 곳마다 정규분포가 나타나는 이유입니다. 짝이 되는 정리는 <b>큰 수의 법칙</b>입니다. 독립인 추출을 많이 한 평균은 평균값에 가까워집니다.</p>
      <p>이 챕터에서는 평균이나 분산만으로 확률의 한계를 정하는 간단한 부등식, 마르코프 부등식과 체비쇼프 부등식으로 두 정리를 증명합니다. 그 과정에서 CLT의 바탕이 되는 적률생성함수와, 이항분포의 확률을 빠르게 어림하게 해 주는 정규 근사를 만납니다.</p>
    `,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: -6, el: 5, dist: 38 }, lit: 'sumpmf', look: {}, scene: 'clt',
    fig: "정규분포로 변해 가는 주사위의 합",
  },
  {
    kicker: '6.1', title: "마르코프와 체비쇼프", sub: "평균과 분산으로 정하는 한계",
    body: `
      <p class="lede">X가 음수가 되지 않고 <i>a</i> &gt; 0이면 <b>마르코프 부등식</b>은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`P(X \ge a) \le \frac{E(X)}{a}`)}</div>
      <p>이유는 이렇습니다. 항상 X ≥ <i>a</i> · 1(X ≥ <i>a</i>)이고, 기댓값을 취하면 E(X) ≥ <i>a</i> P(X ≥ <i>a</i>)입니다. 따라서 분포가 어떻든 평균 소득의 5배보다 많이 버는 사람은 인구의 많아야 1/5입니다.</p>
      <p>이 한계는 거칩니다. 평균이 1인 X ~ Expo(1)에서 마르코프는 P(X ≥ 3) ≤ 1/3을 주지만 실제 값은 e<sup>−3</sup> = ${f(M.P_GE3, 4)}입니다. 그림에서 파란 곡선 1/<i>a</i>는 언제나 빨간 꼬리 e<sup>−<i>a</i></sup> 위에 있으며, 그래야만 합니다.</p>
      <p>마르코프를 (X − μ)²에 적용하고 분산을 쓰면 <b>체비쇼프 부등식</b>이 됩니다.</p>
      <div class="eq">${tex(String.raw`P(|X - \mu| \ge k\sigma) \le \frac{1}{k^2}`)}</div>
      <p>어떤 분포든 확률의 많아야 1/4가 평균에서 표준편차 2배 이상 떨어져 있고, 3배 이상 떨어진 경우는 많아야 1/9입니다. 정규분포에서 2배일 때의 실제 비율은 ${f(M.NORM2, 4)}이고, Expo(1)에서는 P(X ≥ 3) = ${f(M.P_GE3, 4)}입니다. 체비쇼프는 어느 한 분포에 대해서는 느슨하지만 모든 분포에 성립하므로 증명에 유용합니다.</p>
    `,
    cam: { target: [ST.ineq + 0.2, 3.2, 0], az: 0, el: 3, dist: 50 }, lit: 'bound', look: {}, scene: 'ineq',
    fig: "참 꼬리 위의 마르코프 한계",
  },
  {
    kicker: '6.2', title: "큰 수의 법칙", sub: "평균이 평균값에 가까워짐",
    body: `
      <p class="lede">X<sub>1</sub>, X<sub>2</sub>, …가 분포가 같고 평균 μ, 분산 σ²인 독립 확률변수라고 합시다. 그 이동 평균은 X̄<sub><i>n</i></sub> = (X<sub>1</sub> + ⋯ + X<sub><i>n</i></sub>)/<i>n</i>입니다.</p>
      <p>E(X̄<sub><i>n</i></sub>) = μ이고, 독립인 항의 분산은 더해지므로 Var(X̄<sub><i>n</i></sub>) = σ²/<i>n</i>입니다. 그러면 체비쇼프로 <b>약한 큰 수의 법칙</b>이 나옵니다. 모든 ε &gt; 0에 대해,</p>
      <div class="eq">${tex(String.raw`P\big(|\bar X_n - \mu| \ge \varepsilon\big) \le \frac{\sigma^2}{n\varepsilon^2} \to 0`)}</div>
      <p>주사위에서는 σ² = 35/12입니다. 100번 던진 뒤 P(|X̄ − 3.5| ≥ 0.5) ≤ ${f(M.CHEB_100, 4)}입니다. <b>강한 큰 수의 법칙</b>은 더 많은 것을 말합니다. 확률 1로 수열 X̄<sub><i>n</i></sub>은 μ로 수렴합니다.</p>
      <p>그림은 ${M.LLN.n}번씩 던진 다섯 번의 시행을 보여 줍니다. 처음에는 크게 흔들리지만, 끝에서는 모두 3.5에 가깝습니다. ${M.PATHS.map(p => f(p[M.LLN.n - 1], 2)).join(', ')}.</p>
      <p>이 법칙은 높은 눈이 연달아 나온 뒤 나중에 낮은 눈이 나와 “바로잡힌다”고 말하지 않습니다. 주사위는 기억이 없습니다. 초기의 치우침은 상쇄되는 것이 아니라 뒤따르는 많은 던지기에 희석될 뿐입니다. 그렇지 않다고 믿는 것이 <b>도박사의 오류</b>입니다.</p>
    `,
    cam: { target: [ST.lln + 0.8, 3.6, 0], az: 0, el: 3, dist: 38 }, lit: 'path', look: {}, scene: 'lln',
    fig: "이동 평균의 다섯 번의 시행",
  },
  {
    kicker: '6.3', title: "적률생성함수", sub: "하나의 함수에 담긴 분포",
    body: `
      <p class="lede">X의 <b>적률생성함수</b>(MGF)는 0 주변의 어떤 구간에서 <i>t</i>에 대해 유한할 때 <i>M</i>(<i>t</i>) = E(e<sup><i>tX</i></sup>)입니다.</p>
      <p>e<sup><i>tX</i></sup>를 거듭제곱급수로 전개하고 기댓값을 취하면 계수가 곧 적률입니다.</p>
      <div class="eq">${tex(String.raw`M(t) = \sum_{n=0}^{\infty} E(X^n)\,\frac{t^n}{n!}, \qquad M^{(n)}(0) = E(X^n)`)}</div>
      <p>X ~ Expo(1)이면 <i>t</i> &lt; 1에서 <i>M</i>(<i>t</i>) = ∫ e<sup><i>tx</i></sup> e<sup>−<i>x</i></sup> <i>dx</i> = 1/(1 − <i>t</i>)입니다. 이것은 등비급수 1 + <i>t</i> + <i>t</i>² + ⋯이므로 E(X<sup><i>n</i></sup>) = <i>n</i>!입니다. 그림에서 빨간 접선이 곡선을 따라 움직이며, <i>t</i> = 0에서 그 기울기는 E(X) = 1입니다. 파란 곡선은 N(0, 1)의 MGF인 e<sup><i>t</i>²/2</sup>로, 평균이 0이므로 0에서 평평합니다.</p>
      <p>MGF가 강력한 이유는 두 가지 사실입니다. X와 Y가 독립이면 X + Y의 MGF는 곱 <i>M</i><sub>X</sub>(<i>t</i>) <i>M</i><sub>Y</sub>(<i>t</i>)입니다. 그리고 MGF는 분포를 결정합니다. 0 근처에서 MGF가 같은 두 변수는 분포가 같습니다.</p>
      <p>이 둘을 합치면 합의 분포가 정해집니다. N(μ<sub>1</sub>, σ<sub>1</sub>²)의 MGF는 e<sup>μ<sub>1</sub><i>t</i> + σ<sub>1</sub>²<i>t</i>²/2</sup>이고, 이런 둘을 곱하면 지수가 더해지므로 독립인 정규분포의 합은 정규분포입니다. CLT도 같은 방식으로 증명됩니다. 표준화한 합의 MGF가 e<sup><i>t</i>²/2</sup>으로 수렴합니다.</p>
    `,
    cam: { target: [ST.mgf + 1.2, 3.6, 0], az: 0, el: 3, dist: 40 }, lit: 'tangent', look: {}, scene: 'mgf',
    fig: "Expo(1)의 MGF",
  },
  {
    kicker: '6.4', title: "중심극한정리", sub: "많은 조각의 합은 거의 정규분포",
    body: `
      <p class="lede">X<sub>1</sub>, X<sub>2</sub>, …가 분포가 같고 평균 μ, 유한한 분산 σ²인 독립 확률변수라고 합시다. <b>중심극한정리</b>는 표준화한 합이 표준정규분포에 가까워진다고 말합니다.</p>
      <div class="eq">${tex(String.raw`\frac{X_1 + \cdots + X_n - n\mu}{\sigma\sqrt n} \;\to\; N(0, 1) \quad \text{in distribution}`)}</div>
      <p>같은 말로, <i>n</i>이 크면 합 S<sub><i>n</i></sub>은 대략 N(<i>n</i>μ, <i>n</i>σ²)을 따르고 평균 X̄<sub><i>n</i></sub>은 대략 N(μ, σ²/<i>n</i>)을 따릅니다. 원래 분포의 모양은 중요하지 않고 평균과 분산만 중요합니다.</p>
      <p>그림은 <i>n</i>을 ${M.CLT.ns.join(', ')}개의 주사위까지 차례로 늘립니다. 각 막대는 P(S<sub><i>n</i></sub> = <i>s</i>)이며 합성곱으로 정확히 계산해 표준화한 눈금 위의 밀도로 그린 것입니다.</p>
      <p><b>예.</b> 주사위 30개를 던집니다. 합의 평균은 105이고 표준편차는 √(30 × 35/12) = ${f(Math.sqrt(30 * M.D_VAR), 2)}입니다. CLT에 따르면 P(S ≤ 100) ≈ Φ((100.5 − 105)/${f(Math.sqrt(30 * M.D_VAR), 2)}) = ${f(M.P30_CLT, 4)}이고, 정확한 값은 ${f(M.P30_EXACT, 4)}입니다.</p>
      <p>이 정리에는 유한한 분산이 필요합니다. 분산이 없는 코시 분포의 평균은 결코 안정되지 않습니다. 코시 분포에서 <i>n</i>개를 뽑은 평균은 다시 코시 분포이며, 하나를 뽑은 것만큼 넓게 퍼져 있습니다.</p>
    `,
    cam: { target: [ST.clt - 0.6, 3.0, 0], az: 0, el: 3, dist: 36 }, lit: 'phi', look: {}, scene: 'clt',
    fig: "주사위 n개의 합과 정규분포",
  },
  {
    kicker: '6.5', title: "정규 근사", sub: "이항분포의 확률을 빠르게",
    body: `
      <p class="lede">Bin(<i>n</i>, <i>p</i>)는 독립인 베르누이(<i>p</i>) <i>n</i>개의 합이므로, CLT에 따라 <i>n</i>이 크면 N(<i>np</i>, <i>np</i>(1 − <i>p</i>))에 가깝습니다. 흔히 <i>np</i>와 <i>n</i>(1 − <i>p</i>)가 모두 10 이상이어야 한다고 합니다.</p>
      <p>공정한 동전을 ${A.n}번 던집니다. X ~ Bin(${A.n}, 1/2)이고 평균은 ${M.A_MU}, 표준편차는 ${M.A_SD}입니다. P(X ≥ ${A.cut})는 얼마일까요?</p>
      <p>X의 각 값 <i>k</i>는 <i>k</i> − ½에서 <i>k</i> + ½까지의 막대입니다. ${A.cut} 이상의 막대에 맞추려면 정규분포의 넓이는 ${A.cut - 0.5}에서 시작해야 합니다. 이것이 <b>연속성 보정</b>입니다.</p>
      <div class="eq">${tex(String.raw`P(X \ge ${A.cut}) \approx P\!\left(Z \ge \frac{${A.cut - 0.5} - ${M.A_MU}}{${M.A_SD}}\right) = 1 - \Phi(${(A.cut - 0.5 - M.A_MU) / M.A_SD}) = ${f(M.P60.cc, 4)}`)}</div>
      <p>정확한 이항분포의 합은 ${f(M.P60.exact, 4)}입니다. 보정하지 않으면 P(Z ≥ ${(A.cut - M.A_MU) / M.A_SD}) = ${f(M.P60.raw, 4)}로 눈에 띄게 너무 작습니다. 그림은 기준값을 ${A.lo}에서 ${A.hi}로 옮기며 세 가지를 모두 비교합니다.</p>
      <p><i>p</i>가 작고 <i>n</i>이 크며 <i>np</i>가 적당할 때는 3장의 푸아송 근사가 정규 근사보다 낫습니다.</p>
    `,
    cam: { target: [ST.approx - 0.6, 3.4, 0], az: 0, el: 3, dist: 40 }, lit: 'narea', look: {}, scene: 'approx',
    fig: "Bin(100, ½)과 정규분포",
  },
];

export const PLATES = {
  // 6.1
  edens: { text: "Expo(1)의 밀도 e^(−x): 음이 아니며 평균은 1.", facts: () => [['E(X)', '1'], ['SD(X)', '1']] },
  etail: { text: "참 꼬리, P(X ≥ a) = e^(−a).", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['P(X ≥ a)', f(M.tailE(a), 4)]]; } },
  bound: { text: "마르코프 한계 E(X)/a = 1/a: 평균이 1인 모든 음이 아닌 X에 대해 성립합니다.", facts: s => { const a = M.aAt(M.clk(s, 'ineq')); return [['a', f(a, 2)], ['bound', f(M.markov(a), 4)], ['true', f(M.tailE(a), 4)]]; } },
  truth: { text: "비교를 위한 Expo(1)의 참 꼬리 e^(−a).", facts: () => [['P(X ≥ 3)', f(M.P_GE3, 4)], ["a = 3에서의 마르코프", f(M.MARKOV3, 4)]] },
  // 6.2
  path: { text: "주사위 던지기 한 수열의 이동 평균.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['n', `${n}`], ["지금까지의 평균", f(M.PATHS[0][n - 1], 3)]]; } },
  paths: { text: "독립인 시행 네 개 더.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.PATHS.slice(1).map((p, i) => [`run ${i + 2}`, f(p[n - 1], 3)]); } },
  mu: { text: "한 번 던졌을 때의 평균 3.5.", facts: () => [['μ', '3.5'], ['σ²', '35/12']] },
  // 6.3
  mgfe: { text: "Expo(1)의 MGF: t < 1에서 1/(1 − t). t = 1을 넘으면 무한대입니다.", facts: () => [['M(0)', '1'], ['M(0.5)', '2'], ['E(Xⁿ)', 'n!']] },
  mgfn: { text: "N(0, 1)의 MGF: e^(t²/2).", facts: () => [['E(Z)', '0'], ['E(Z²)', '1']] },
  tangent: { text: "t에서 M의 접선. t = 0에서의 기울기가 평균입니다.", facts: s => { const t = M.tAt(M.clk(s, 'mgf')); return [['t', f(t, 2)], ['M(t)', f(M.mgfE(t), 3)], ['M′(t)', f(M.dmgfE(t), 3)]]; } },
  // 6.4
  sumpmf: { text: "표준화한 주사위 n개의 합의 정확한 PMF: 각 막대의 넓이는 P(Sₙ = s).", facts: s => { const n = M.nAt(M.clk(s, 'clt')); return [['n', `${n}`], ['mean', f(3.5 * n, 1)], ['SD', f(Math.sqrt(M.D_VAR * n), 3)]]; } },
  phi: { text: "표준정규분포 밀도.", facts: () => [['φ(0)', f(M.normPdf(0), 4)]] },
  // 6.5
  binbars: { text: "기준값 아래 Bin(100, 1/2)의 PMF.", facts: () => [['mean', `${M.A_MU}`], ['SD', `${M.A_SD}`]] },
  binTail: { text: "기준값 이상의 막대. 그 합이 정확한 P(X ≥ 기준값)입니다.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['exact', f(M.exactGE(c), 4)]]; } },
  ncurve: { text: "평균 50, 표준편차 5인 정규분포 밀도.", facts: () => [['μ', `${M.A_MU}`], ['σ', `${M.A_SD}`]] },
  narea: { text: "기준값 − ½부터의 정규분포 넓이: 연속성 보정을 한 추정값.", facts: s => { const c = M.cutAt(M.clk(s, 'approx')); return [['cut', `${c}`], ['corrected', f(M.ccGE(c), 4)], ['uncorrected', f(M.rawGE(c), 4)], ['exact', f(M.exactGE(c), 4)]]; } },
};
