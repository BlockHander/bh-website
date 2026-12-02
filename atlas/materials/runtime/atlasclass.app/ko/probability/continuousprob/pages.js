// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const B = M.BUS, IQ = M.IQ, PP = M.PP;

export const PAGES = [
  {
    kicker: "4장", title: "연속확률변수", sub: "밀도, 넓이, 변수변환",
    body: `
      <p class="lede">1733년 아브라함 드 무아브르는 시행 횟수가 많을 때 이항분포가 매끄러운 종 모양 곡선에 가깝다는 것을 발견했습니다. 가우스는 나중에 천문 측정의 오차에 같은 곡선을 썼고, 이것이 <b>정규분포</b>가 되었습니다.</p>
      <p>연속확률변수는 구간 안의 어떤 값이든 가질 수 있습니다. 키, 기다리는 시간, 오차가 그 예입니다. 정확히 하나의 값이 될 확률은 0이므로, 대신 <b>밀도</b>로 나타내고 확률은 그 아래의 <b>넓이</b>입니다.</p>
      <p>그림은 표준정규분포의 밀도입니다. 빨간 띠는 평균에서 표준편차 1, 2, 3 이내의 넓이로, 전체의 ${f(100 * M.WITHIN[0], 1)}%, ${f(100 * M.WITHIN[1], 1)}%, ${f(100 * M.WITHIN[2], 1)}%입니다.</p>
      <p>이 챕터에서는 확률밀도함수와 누적분포함수, 적분으로 구하는 기댓값, 균등분포와 그것으로 다른 모든 분포를 만들 수 있는 이유, 지수분포와 그 무기억성, 정규분포, 확률변수의 함수, 그리고 지수분포를 푸아송 분포의 횟수와 이어 주는 푸아송 과정을 다룹니다.</p>
    `,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: -6, el: 5, dist: 40 }, lit: 'band', look: {}, scene: 'normal',
    fig: "종 모양 곡선",
  },
  {
    kicker: '4.1', title: "PDF와 CDF", sub: "곡선 아래의 넓이로서의 확률",
    body: `
      <p class="lede">확률변수 X가 <b>연속</b>이라는 것은 <b>확률밀도함수</b>(PDF) <i>f</i>가 있다는 뜻입니다. <i>f</i>(<i>x</i>) ≥ 0이고 전체 넓이가 1인 함수로서 다음을 만족합니다.</p>
      <div class="eq">${tex(String.raw`P(a < X < b) = \int_a^b f(x)\,dx`)}</div>
      <p>밀도는 확률이 아닙니다. 1보다 클 수 있고, 그 아래의 넓이만 확률입니다. 한 점의 넓이는 0이므로 P(X = <i>a</i>) = 0이고, &lt;와 ≤는 같은 답을 줍니다.</p>
      <p>[0, 2]에서 <i>f</i>(<i>x</i>) = ¾ <i>x</i>(2 − <i>x</i>)라고 합시다. 그 넓이는 ¾ (4 − 8/3) = 1입니다. <b>CDF</b> F(<i>x</i>) = P(X ≤ <i>x</i>)는 왼쪽부터 <i>x</i>까지의 넓이입니다.</p>
      <div class="eq">${tex(String.raw`F(x) = \int_0^x \tfrac34 t(2-t)\,dt = \frac{3x^2 - x^3}{4}, \qquad 0 \le x \le 2`)}</div>
      <p>그림에서 빨간 넓이가 PDF를 가로질러 쓸고 지나가는 동안, 오른쪽의 점은 CDF를 따라 같은 값까지 올라갑니다. 거꾸로 PDF는 CDF의 기울기입니다. <i>f</i> = F′. 따라서 P(${M.A1} &lt; X &lt; ${M.B1}) = F(${M.B1}) − F(${M.A1}) = ${f(M.P_AB, 4)}입니다.</p>
      <p>기댓값은 합을 적분으로 바꾼 것이고, LOTUS도 같은 방식으로 작동합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} E(X) &= \int x f(x)\,dx = ${M.E1} \\ E(X^2) &= \int x^2 f(x)\,dx = ${f(M.EX2_1, 1)} \\ \operatorname{Var}(X) &= E(X^2) - (EX)^2 = ${f(M.VAR1, 1)} \end{aligned}`)}</div>
    `,
    cam: { target: [ST.pdf - 0.4, 3.0, 0], az: 0, el: 3, dist: 46 }, lit: 'area', look: {}, scene: 'pdf',
    fig: "PDF 아래의 넓이, CDF 위의 높이",
  },
  {
    kicker: '4.2', title: "균등분포와 보편성", sub: "하나의 균등분포로 어떤 분포든 만들기",
    body: `
      <p class="lede">밀도가 평평하면, 즉 구간에서 <i>f</i>(<i>x</i>) = 1/(<i>b</i> − <i>a</i>)이면 X는 (<i>a</i>, <i>b</i>)에서 <b>균등분포</b>를 따릅니다. 확률은 길이에 비례합니다. 평균은 중점 (<i>a</i> + <i>b</i>)/2이고, 분산은 (<i>b</i> − <i>a</i>)²/12입니다.</p>
      <p>(0, 1)에서의 균등분포는 다른 모든 분포의 원료입니다. <b>균등분포의 보편성:</b> F가 연속이고 증가하는 CDF이고 U ~ Unif(0, 1)이면,</p>
      <div class="eq">${tex(String.raw`X = F^{-1}(U) \ \text{has CDF } F, \qquad \text{because } P(F^{-1}(U) \le x) = P(U \le F(x)) = F(x)`)}</div>
      <p>반대 방향도 성립합니다. X의 CDF가 F이면 F(X)는 Unif(0, 1)을 따릅니다.</p>
      <p>그림은 CDF가 F(<i>x</i>) = 1 − e<sup>−<i>x</i></sup>인 지수분포로 이를 보여 줍니다. <i>u</i> = 1 − e<sup>−<i>x</i></sup>를 풀면 <i>x</i> = −ln(1 − <i>u</i>)입니다. 빨간 공은 왼쪽의 균등한 높이 <i>u</i>에서 출발해 곡선까지 가로질러 간 뒤 아래의 <i>x</i>로 떨어집니다. 균등분포 난수 ${M.UNI.n}개가 e<sup>−<i>x</i></sup> 모양의 히스토그램으로 쌓입니다.</p>
      <p>컴퓨터는 이렇게 시뮬레이션합니다. 난수 생성기가 균등분포 값을 내고, 역 CDF가 이를 다른 어떤 분포로든 바꿉니다. Expo(1)의 중앙값은 F<sup>−1</sup>(0.5) = ln 2 = ${f(M.MEDIAN_E, 3)}입니다.</p>
    `,
    cam: { target: [ST.universal - 1.9, 1.0, 0], az: 0, el: 3, dist: 42 }, lit: 'udraws', look: {}, scene: 'universal',
    fig: "역 CDF를 통과하는 균등한 높이",
  },
  {
    kicker: '4.3', title: "지수분포", sub: "기억이 없는 대기 시간",
    body: `
      <p class="lede">X ~ Expo(λ)는 <i>x</i> &gt; 0에서 밀도 λe<sup>−λ<i>x</i></sup>를 가지므로 P(X &gt; <i>x</i>) = e<sup>−λ<i>x</i></sup>입니다. 평균은 1/λ, 분산은 1/λ²입니다. 전화, 붕괴, 고장 같은 대기 시간을 모형화합니다.</p>
      <p>대기 시간이 평균 ${B.mean}분인 지수분포를 따르는 버스를 생각합시다. λ = 1/${B.mean}입니다. ${B.s}분보다 오래 기다릴 확률은 e<sup>−1</sup> = ${f(M.P_GT10, 4)}이고, 중앙값은 ${B.mean} ln 2 = ${f(B.mean * M.MEDIAN_E, 2)}분으로 평균보다 짧습니다.</p>
      <p>이제 이미 ${B.s}분을 기다렸다고 합시다. 지수분포는 <b>무기억성</b>을 가집니다.</p>
      <div class="eq">${tex(String.raw`P(X > ${B.s + B.t} \mid X > ${B.s}) = \frac{e^{-${B.s + B.t}/${B.mean}}}{e^{-${B.s}/${B.mean}}} = e^{-${B.t}/${B.mean}} = P(X > ${B.t}) = ${f(M.P_GT15_GIVEN_10, 4)}`)}</div>
      <p>이미 기다린 시간은 아무 영향이 없습니다. 그림이 그 이유를 보여 줍니다. ${B.s} 이후의 빨간 밀도 꼬리를 ${B.s}분만큼 뒤로 밀고 1/P(X &gt; ${B.s}) = e배로 늘리면 전체 곡선과 정확히 겹칩니다. 기다렸다는 조건에서 남은 대기 시간은 새로운 Expo(1/${B.mean})입니다.</p>
      <p>지수분포는 이 성질을 가진 유일한 연속분포입니다. 전구와 사람의 수명은 닳기 때문에 무기억성이 아니지만, 다음 방사성 붕괴까지의 시간은 무기억성입니다.</p>
    `,
    cam: { target: [ST.expo - 0.2, 3.2, 0], az: 0, el: 3, dist: 43 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "꼬리가 다시 전체 곡선이 된다",
  },
  {
    kicker: '4.4', title: "정규분포", sub: "종 모양 곡선과 68–95–99.7 법칙",
    body: `
      <p class="lede"><b>표준정규분포</b> Z ~ N(0, 1)의 밀도는 φ(<i>z</i>) = e<sup>−<i>z</i>²/2</sup>/√(2π)입니다. 그 CDF Φ는 초등함수로 된 식이 없어서 표를 보거나 계산해서 구합니다.</p>
      <p>평균이 μ이고 표준편차가 σ인 정규분포는 X = μ + σZ이며 N(μ, σ²)으로 씁니다. 확률을 구하려면 평균을 빼고 σ로 나누어 <b>표준화</b>합니다.</p>
      <div class="eq">${tex(String.raw`P(X \le x) = \Phi\!\left(\frac{x - \mu}{\sigma}\right)`)}</div>
      <p>IQ 점수는 N(${IQ.mu}, ${IQ.sd}²)이 되도록 맞춥니다. ${IQ.cut}을 넘는 점수는 <i>z</i> = (${IQ.cut} − ${IQ.mu})/${IQ.sd} = ${(IQ.cut - IQ.mu) / IQ.sd}로, 평균보다 표준편차 단위로 그만큼 위이므로 P(X &gt; ${IQ.cut}) = 1 − Φ(2) = ${f(M.P_IQ, 4)}이며, 약 ${Math.round(1 / M.P_IQ)}명 중 1명입니다.</p>
      <p>그림의 띠는 ±1σ, ±2σ, ±3σ로 차례로 넓어지며 ${f(100 * M.WITHIN[0], 2)}%, ${f(100 * M.WITHIN[1], 2)}%, ${f(100 * M.WITHIN[2], 2)}%입니다. 정확한 95% 지점은 Φ<sup>−1</sup>(0.975) = ${f(M.Z95, 2)}입니다.</p>
      <p>정규분포는 대칭이므로 Φ(−<i>z</i>) = 1 − Φ(<i>z</i>)입니다. 독립인 정규분포의 합은 정규분포이고, 평균과 분산이 각각 더해집니다. 또 중심극한정리(6장)에 따라 거의 어떤 모양이든 독립인 조각이 많이 모인 합은 거의 정규분포이며, 그래서 종 모양 곡선이 어디에나 나타납니다.</p>
    `,
    cam: { target: [ST.normal - 1.0, 2.8, 0], az: 0, el: 3, dist: 36 }, lit: 'band', look: {}, scene: 'normal',
    fig: "표준편차 1, 2, 3 이내",
  },
  {
    kicker: '4.5', title: "확률변수의 함수", sub: "CDF법과 변수변환",
    body: `
      <p class="lede">X가 연속이고 Y = <i>g</i>(X)일 때, Y의 밀도는 <i>f</i><sub>X</sub>(<i>g</i>(<i>x</i>))가 아닙니다. 이를 구하는 안전한 방법은 CDF를 거치는 것입니다.</p>
      <p>X ~ Unif(0, 1)이고 Y = X²이라고 합시다. 0 &lt; <i>y</i> &lt; 1에서,</p>
      <div class="eq">${tex(String.raw`F_Y(y) = P(X^2 \le y) = P(X \le \sqrt y) = \sqrt y, \qquad f_Y(y) = F_Y'(y) = \frac{1}{2\sqrt y}`)}</div>
      <p>따라서 P(Y &lt; 0.25) = P(X &lt; 0.5) = ${f(M.P_Y_LT_QUARTER, 1)}입니다. 제곱한 값의 절반이 아래쪽 4분의 1에 떨어집니다. 1보다 작은 수를 제곱하면 더 작아지고, 0 근처일수록 더 많이 작아지므로 값들이 그곳에 쌓입니다. 그림에서 각 빨간 공은 균등한 <i>x</i>에서 곡선까지 올라간 뒤 왼쪽으로 꺾어 <i>y</i> = <i>x</i>²로 갑니다. 왼쪽의 파란 막대는 Y의 히스토그램이며 곡선 1/(2√<i>y</i>) 아래에 있습니다.</p>
      <p>증가(또는 감소)하는 <i>g</i>와 그 역함수 <i>x</i> = <i>g</i><sup>−1</sup>(<i>y</i>)에 대해 다음과 같은 <b>변수변환</b> 공식이 성립합니다.</p>
      <div class="eq">${tex(String.raw`f_Y(y) = f_X(x) \left| \frac{dx}{dy} \right|`)}</div>
      <p>여기서 <i>dx</i>/<i>dy</i> = 1/(2√<i>y</i>)입니다. 평균만 구할 때는 밀도가 필요 없습니다. LOTUS로 E(Y) = ∫<sub>0</sub><sup>1</sup> <i>x</i>² <i>dx</i> = 1/3 = ${f(M.E_Y, 3)}입니다. 이는 (EX)² = 1/4와 같지 않습니다. 일반적으로 E(<i>g</i>(X)) ≠ <i>g</i>(E X)입니다.</p>
    `,
    cam: { target: [ST.transform - 1.0, 3.2, 0], az: 0, el: 3, dist: 45 }, lit: 'yhist', look: {}, scene: 'transform',
    fig: "균등분포 난수 제곱하기",
  },
  {
    kicker: '4.6', title: "푸아송 과정", sub: "지수분포의 간격과 푸아송 분포의 횟수",
    body: `
      <p class="lede">비율 λ인 <b>푸아송 과정</b>은 시간에 따라 도착이 이어지는 흐름으로, 길이 <i>t</i>인 임의의 구간에서의 도착 수가 Pois(λ<i>t</i>)를 따르고 서로소인 구간들에서의 도착 수는 독립입니다.</p>
      <p>같은 과정을 간격으로도 나타낼 수 있습니다. 첫 도착까지의 시간이 <i>t</i>보다 긴 것은 [0, <i>t</i>]에 도착이 없는 것과 정확히 같으므로,</p>
      <div class="eq">${tex(String.raw`P(T_1 > t) = P(N_t = 0) = e^{-\lambda t}`)}</div>
      <p>첫 번째 대기 시간은 Expo(λ)이고, 무기억성 덕분에 이후의 모든 간격도 새롭고 독립인 Expo(λ)입니다. <i>n</i>번째 도착 시간은 이 중 <i>n</i>개의 합이므로 Gamma(<i>n</i>, λ)를 따릅니다.</p>
      <p>그림은 분당 λ = ${PP.rate}로 한 시간을 시뮬레이션합니다. 도착은 ${M.ARRIVALS.length}번(기댓값은 ${PP.rate * PP.minutes}번)이고, 평균 간격은 ${f(M.MEAN_GAP, 3)}분이며 1/${PP.rate} = ${f(1 / PP.rate, 3)}과 비교됩니다. 오른쪽의 파란 막대는 도착이 0, 1, 2, …번인 분의 수를 세고, 빨간 표시는 독립인 Pois(${PP.rate}) 60개가 줄 것으로 기대되는 값입니다.</p>
      <p>어떤 1분 동안 도착이 없을 확률은 e<sup>−${PP.rate}</sup> = ${f(M.P_NONE_MIN, 4)}이고, 간격이 1분의 절반보다 길 확률은 e<sup>−1.5</sup> = ${f(M.P_GAP_GT_HALF, 4)}입니다. 고객 센터에 오는 전화, 가이거 계수기의 클릭, 경기의 득점은 흔히 이렇게 모형화합니다.</p>
    `,
    cam: { target: [ST.process, 3.0, 0], az: 0, el: 3, dist: 52 }, lit: 'arrivals', look: {}, scene: 'process',
    fig: "한 시간의 도착",
  },
];

export const PLATES = {
  // 4.1
  density: { text: "[0, 2]에서 PDF f(x) = ¾ x(2 − x). 전체 넓이는 1이며, 높이는 확률이 아니라 밀도입니다.", facts: () => [['f(1)', '0.75'], ['E(X)', `${M.E1}`], ['Var(X)', f(M.VAR1, 1)]] },
  area: { text: "x까지 f 아래의 넓이: P(X ≤ x).", facts: s => { const x = M.pdfX(M.clk(s, 'pdf')); return [['x', f(x, 2)], ['P(X ≤ x)', f(M.cdf1(x), 4)]]; } },
  cdfc: { text: "CDF F(x) = (3x² − x³)/4. 0에서 1까지 오르며, 각 x에서의 기울기는 f(x)입니다.", facts: () => [[`F(${M.A1})`, f(M.cdf1(M.A1), 4)], [`F(${M.B1})`, f(M.cdf1(M.B1), 4)], [`P(${M.A1} < X < ${M.B1})`, f(M.P_AB, 4)]] },
  // 4.2
  ecdf: { text: "Expo(1)의 CDF F(x) = 1 − e^(−x). 거꾸로 읽으면 높이 u를 x = −ln(1 − u)로 바꿉니다.", facts: () => [['F⁻¹(0.5)', f(M.MEDIAN_E, 4)], ['F⁻¹(0.9)', f(M.toExpo(0.9), 4)]] },
  ehist: { text: "지금까지의 추출에 대한 x = −ln(1 − u)의 히스토그램을 밀도로 조정해 e^(−x)와 비교.", facts: s => { const k = M.landedU(M.uniT(M.clk(s, 'universal'))); return [['draws', `${k}`], ["지금까지의 평균", k ? f(M.XS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(X)', '1']]; } },
  udraws: { text: "(0, 1)에서의 균등분포 추출 u: 각각 높이 u에서 CDF까지 가로질러 간 뒤 그 x로 떨어집니다.", facts: () => [['draws', `${M.UNI.n}`], ['distribution', 'Unif(0, 1)']] },
  // 4.3
  epdf: { text: `평균 ${B.mean}분인 대기 시간의 밀도: λe^(−λx), λ = 1/${B.mean}.`, facts: () => [['mean', `${B.mean} min`], ['median', `${f(B.mean * M.MEDIAN_E, 2)} min`], ['sd', `${B.mean} min`]] },
  tail: { text: `${B.s}분 이후의 밀도 부분. 뒤로 밀고 e배로 늘리면 전체 곡선이 됩니다. 대기 시간은 기억이 없습니다.`, facts: () => [[`P(X > ${B.s})`, f(M.P_GT10, 4)], [`P(X > ${B.s + B.t} | X > ${B.s})`, f(M.P_GT15_GIVEN_10, 4)], [`P(X > ${B.t})`, f(M.P_GT5, 4)]] },
  // 4.4
  npdf: { text: "표준정규분포 밀도 φ(z) = e^(−z²/2)/√(2π). 축 아래는 같은 점들을 IQ 눈금 N(100, 15²)에 나타낸 것입니다.", facts: () => [['φ(0)', f(M.normPdf(0), 4)], [`P(IQ > ${IQ.cut})`, f(M.P_IQ, 4)]] },
  band: { text: "평균에서 표준편차 k 이내의 넓이.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['P(|Z| < k)', f(M.WITHIN[k - 1], 4)], ["IQ 범위", `${IQ.mu - k * IQ.sd} to ${IQ.mu + k * IQ.sd}`]]; } },
  // 4.5
  square: { text: "y = x²: (0, 1)의 각 x가 더 작은 y로 갑니다.", facts: () => [['F_Y(y)', '√y'], ['P(Y < 0.25)', f(M.P_Y_LT_QUARTER, 2)]] },
  yhist: { text: "지금까지의 추출에 대한 Y = X²의 히스토그램을 밀도로 나타내 1/(2√y)와 비교.", facts: s => { const k = M.landedT(M.trT(M.clk(s, 'transform'))); return [['draws', `${k}`], ["지금까지의 평균", k ? f(M.TYS.slice(0, k).reduce((a, b) => a + b, 0) / k, 3) : '–'], ['E(Y)', f(M.E_Y, 3)]]; } },
  xdraws: { text: "(0, 1)에서 X의 균등분포 추출.", facts: () => [['draws', `${M.TR.n}`], ['E(X)', '0.5'], ['(EX)²', '0.25']] },
  // 4.6
  timeline: { text: "한 시간을 10분씩 행으로 나누고 1분마다 눈금 표시.", facts: s => [['minutes', `${Math.floor(M.ppT(M.clk(s, 'process')))}`]] },
  arrivals: { text: `분당 ${PP.rate}의 비율로 도착. 도착 사이의 간격은 독립인 Expo(${PP.rate})입니다.`, facts: s => { const T = M.ppT(M.clk(s, 'process')); return [["지금까지의 도착", `${M.ARRIVALS.filter(t => t < T).length}`], ["평균 간격", f(M.MEAN_GAP, 3)], ['1/λ', f(1 / PP.rate, 3)]]; } },
  counts: { text: "지금까지의 분 중 도착이 0, 1, 2, …번인 분의 수.", facts: s => { const h = M.histPP(M.ppT(M.clk(s, 'process'))); return [0, 2, 3, 4].map(k => [`${k} arrivals`, `${h[k]}`]); } },
  ppois: { text: `독립인 Pois(${PP.rate}) 60개가 줄 것으로 기대되는 값.`, facts: () => [0, 2, 3, 4].map(k => [`${k} arrivals`, f(60 * M.pois(k, PP.rate), 1)]) },
};
