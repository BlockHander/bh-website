// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.POP, O = M.OUT, I95 = M.CI95, I99 = M.CI99;
const ts = I95.ts.toFixed(3), ts99 = I99.ts.toFixed(3);
const R = Math.sqrt(O.r2 / 100);
const iv = I => `(${f(I.lo, 3)}, ${f(I.hi, 3)})`;
const maxRes = Math.max(...M.RES.map(Math.abs));

export const PAGES = [
  {
    kicker: "9장", title: "기울기에 대한 추론", sub: "이 추세는 진짜일까?",
    body: `
      <p class="lede">최소제곱직선은 하나의 표본을 설명합니다. 추론은 그 직선이 모집단 전체의 직선에 대해 무엇을 말해 주는지 묻습니다.</p>
      <p>한 교사가 학생 ${P.n}명을 무작위로 뽑아 각자 시험 공부를 몇 시간 했는지와 점수를 기록합니다. 대체로 시간이 길수록 점수가 높습니다. 하지만 이 추세는 진짜일까요, 아니면 이렇게 작은 표본에서 우연히 나타날 수도 있을까요?</p>
      <p>그림은 답을 아는 모집단을 만듭니다. 검은 직선은 <b>모집단 회귀직선</b>, 즉 각 공부 시간에서의 평균 점수입니다. 각 <i>x</i>에서 점수는 직선 주위에 정규분포로 퍼집니다(파란 곡선). 각 학생의 점수는 그 학생의 공부 시간에 해당하는 곡선에서 뽑힙니다.</p>
      <p>빨간 직선은 표본에 적합한 직선입니다. 기울기는 <i>b</i> = ${f(O.b, 3)}이고, 모집단의 기울기는 β = ${P.beta}입니다. 실제로는 β를 알 수 없고, 우리가 가진 것은 <i>b</i>뿐입니다.</p>
      <p>이 단원에서는 모형을 설명하고, <i>b</i>가 표본마다 어떻게 달라지는지 보고, 조건을 확인하고, β의 <b>신뢰구간</b>을 만들고, β = 0인지 <b>검정</b>하고, 컴퓨터 출력에서 이를 읽어 내며, 마지막으로 이 과정의 모든 절차 중 알맞은 것을 고르는 법을 다룹니다.</p>`,
    cam: { target: [ST.model + 0.4, 2.7, 0.6], az: 30, el: 13, dist: 33 }, lit: 'sample', look: {}, scene: 'model',
    fig: "모집단의 직선과 표본 하나",
  },
  {
    kicker: '9.1', title: "모집단 회귀 모형", sub: "모든 x에서 y는 정규분포를 따른다",
    body: `
      <p class="lede">기울기에 대한 추론은 하나의 모형을 가정합니다. 각 <i>x</i>값에서 반응 <i>y</i>는 정규분포를 따르고, 중심은 한 직선 위에 있으며, 퍼진 정도는 모두 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_y &= \alpha + \beta x \\ y &= \alpha + \beta x + \varepsilon,\quad \varepsilon \sim N(0,\ \sigma)\end{aligned}`)}</div>
      <p><b>α</b>, <b>β</b>, <b>σ</b>는 모수입니다. 각각 모집단 회귀직선의 절편과 기울기, 그리고 직선 주위 <i>y</i>의 표준편차로, 모든 <i>x</i>에서 같습니다. 표본은 각각을 통계량으로 추정합니다.</p>
      <table class="data">
        <tr><th>모수</th><th>통계량</th><th>그림에서</th></tr>
        <tr><td>α (절편)</td><td><i>a</i></td><td>${P.alpha} → ${f(O.a, 3)}</td></tr>
        <tr><td>β (기울기)</td><td><i>b</i></td><td>${P.beta} → ${f(O.b, 3)}</td></tr>
        <tr><td>σ (직선 주위의 표준편차)</td><td><i>s</i></td><td>${P.sigma} → ${f(O.s, 3)}</td></tr>
        <tr><td>μ<sub><i>y</i></sub> (<i>x</i>에서 <i>y</i>의 평균)</td><td><i>ŷ</i></td><td>α + β<i>x</i> → <i>a</i> + <i>bx</i></td></tr>
      </table>
      <p>β는 학교 전체 학생을 통틀어 공부 시간이 1시간 늘 때 <b>평균</b> 점수가 변하는 양입니다. 여기서 β = ${P.beta}이므로 ${M.BELLS[1]}시간일 때 평균은 ${M.mu(M.BELLS[1])}, ${M.BELLS[2]}시간일 때 ${M.mu(M.BELLS[2])}입니다.</p>
      <p><i>s</i>는 잔차로 σ를 추정하며, <i>a</i>와 <i>b</i> 두 수를 먼저 추정했기 때문에 <i>n</i> − 2로 나눕니다.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = ${f(O.s, 3)}`)}</div>
      <p>이 단원의 모든 검정 뒤에 있는 질문은 이것입니다. 점들이 정말로 한 직선 위에 늘어서 있는가, 아니면 β가 0이어도 <i>b</i> 같은 기울기가 우연히 나올 수 있는가?</p>`,
    cam: { target: [ST.model + 0.6, 2.8, 0.7], az: 42, el: 11, dist: 30 }, lit: 'bells', look: {}, scene: 'model',
    fig: "모든 x에서 정규분포, σ는 같다",
  },
  {
    kicker: '9.1', title: "표본 기울기는 달라진다", sub: "b의 표집분포",
    body: `
      <p class="lede">같은 모집단에서 다른 표본을 뽑으면 다른 직선과 다른 기울기가 나옵니다. 가능한 모든 표본의 기울기가 이루는 분포가 <b><i>b</i>의 표본분포</b>입니다.</p>
      <p>그림에서는 같은 ${P.n}개의 공부 시간을 유지하고 새 점수를 ${M.NFAN}번 뽑습니다. 적합선(빨강, 이후 회색)은 참된 직선 주위로 조금씩 다르게 기울고, 각 기울기는 점도표에 떨어집니다.</p>
      <p>모형이 성립하면 <i>b</i>의 표본분포는 정규분포이고 중심은 β입니다(<i>b</i>는 <b>불편</b>추정량). 표준편차는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sigma_b = \frac{\sigma}{\sigma_x\sqrt n} = \frac{${P.sigma}}{${f(M.SIGMA_X, 3)}\sqrt{${P.n}}} = ${f(M.SIGMA_B, 3)}`)}</div>
      <p>여기서 σ<sub><i>x</i></sub>는 <i>x</i>값들의 표준편차입니다(<i>n</i>으로 나눔). ${M.NFAN}개 기울기의 평균은 ${f(M.FAN_MEAN, 2)}, 표준편차는 ${f(M.FAN_SD, 2)}로, 각각 ${P.beta}, ${f(M.SIGMA_B, 2)}에 가깝습니다.</p>
      <p><b><i>b</i>의 변동이 작아지는 경우:</b> 직선 주위의 흩어짐이 작을 때(σ가 작을 때), <i>x</i>의 퍼짐이 클 때(σ<sub><i>x</i></sub>가 클 때), 표본이 클 때입니다. <i>x</i>값을 넓게 퍼뜨리면 모아 놓을 때보다 직선이 더 잘 고정됩니다.</p>
      <p>σ는 알 수 없으므로 <i>s</i>로, σ<sub><i>x</i></sub>√<i>n</i>은 <i>s<sub>x</sub></i>√(<i>n</i> − 1)로 바꿉니다. 그러면 기울기의 <b>표준오차</b>가 되고, 이것으로 표준화하면 자유도 <i>n</i> − 2의 <i>t</i>분포가 됩니다.</p>
      <div class="eq">${tex(String.raw`SE_b = \frac{s}{s_x\sqrt{n-1}} = \frac{${f(O.s, 3)}}{${f(M.FIT.sx, 3)}\sqrt{${P.n - 1}}} = ${f(O.seB, 3)}`)}</div>
      <div class="eq">${tex(String.raw`t = \frac{b-\beta}{SE_b},\qquad df = n-2`)}</div>`,
    cam: { target: [ST.fan - 0.6, 2.7, 0], az: 0, el: 4, dist: 50 }, lit: 'dotplot', look: {}, scene: 'fan',
    fig: "표본마다 하나씩의 기울기",
  },
  {
    kicker: '9.2', title: "추론의 조건", sub: "LINER: 선형, 독립, 정규, 등분산, 무작위",
    body: `
      <p class="lede">모형이 맞을 때만 구간과 검정을 믿을 수 있습니다. 계산하기 전에 다섯 가지 조건을 데이터로 확인하세요.</p>
      <table class="data">
        <tr><th>조건</th><th>확인 방법</th></tr>
        <tr><td><b>L</b> 선형</td><td>산점도가 대략 직선 모양이고, 잔차그림에 곡선 패턴이 없다</td></tr>
        <tr><td><b>I</b> 독립</td><td>비복원추출일 때: <i>n</i> ≤ 모집단의 10%</td></tr>
        <tr><td><b>N</b> 정규</td><td>잔차의 히스토그램이나 점도표에 강한 치우침이나 이상치가 없다</td></tr>
        <tr><td><b>E</b> 등분산</td><td>잔차그림에서 부채꼴 모양이 없고, 모든 <i>x</i>에서 흩어짐이 같다</td></tr>
        <tr><td><b>R</b> 무작위</td><td>무작위 표본 또는 무작위 배정 실험</td></tr>
      </table>
      <p>${P.n}명의 학생의 경우: 잔차그림(가운데)은 0 주위의 규칙 없는 띠 모양이며 곡선도 부채꼴도 없으므로 선형 조건과 등분산 조건을 만족합니다. 잔차의 히스토그램(오른쪽)은 봉우리가 하나이고 강한 치우침이 없습니다. 가장 큰 잔차는 ${f(maxRes, 1)}로 약 ${f(maxRes / O.s, 1)} <i>s</i>이며 극단적인 이상치는 아닙니다. 학생들은 무작위 표본이었고, ${P.n} ≤ 학교 학생 ${M.SCHOOL}명의 10%입니다.</p>
      <p><b>흔한 실수.</b> 정규성은 <i>x</i>나 <i>y</i>가 아니라 <b>잔차</b>에서 확인합니다. 여기서는 치우친 잔차그림을 눈감아 주는 “<i>n</i> ≥ 30” 규칙이 없습니다. 잔차그림이 곡선 모양이면 기울기가 알맞은 요약이 아니라는 뜻이며, 어떤 구간으로도 해결할 수 없습니다.</p>`,
    cam: { target: [ST.resid + 3.4, 2.5, 0], az: 0, el: 4, dist: 40 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "잔차: 곡선도 없고, 부채꼴도 없다",
  },
  {
    kicker: '9.2', title: "회귀 분석 출력 읽기", sub: "Coef, SE Coef, T, P, S, R-Sq",
    body: `
      <p class="lede">소프트웨어는 회귀 결과를 표준 표로 출력합니다. 이 단원에 필요한 수가 모두 들어 있습니다.</p>
      ${M.OUTPUT}
      <p><b>Coef.</b> Constant 행은 절편 <i>a</i>를, 설명변수 이름의 행은 기울기 <i>b</i>를 줍니다.</p>
      <div class="eq">${tex(String.raw`\widehat{\text{score}} = ${f(O.a, 3)} + ${f(O.b, 3)}\,(\text{hours})`)}</div>
      <p>Hours의 <b>SE Coef</b>는 <i>SE<sub>b</sub></i> = ${f(O.seB, 3)}입니다. <b>T</b> = Coef/SE Coef = ${O.t}로, H<sub>0</sub>: β = 0의 검정통계량입니다. <b>P</b> = ${O.p.toFixed(3)}는 그 양측 P-값입니다.</p>
      <p><b>S</b> = <i>s</i> = ${f(O.s, 3)}: 실제 점수는 예측 점수와 보통 약 ${f(O.s, 1)}점 차이가 납니다. <b>R-Sq</b> = <i>r</i><sup>2</sup>: 점수 변동의 ${O.r2}%가 공부 시간에 대한 선형 모형으로 설명됩니다. 그러면 <i>r</i> = +√${(O.r2 / 100).toFixed(3)} = ${R.toFixed(3)}이며, 기울기처럼 양수입니다.</p>
      <p><b>기울기의 해석:</b> 공부 시간이 1시간 늘 때마다 예측 점수는 약 ${f(O.b, 3)}점 증가합니다.</p>
      <p><b>흔한 실수.</b> Constant 행의 T와 P는 α = 0을 검정하는 것으로, 묻는 의미가 거의 없습니다. S는 <i>SE<sub>b</sub></i>가 아닙니다. R-Sq(adj)는 이 과정에서 필요하지 않습니다.</p>`,
    cam: { target: [ST.resid - 9.8, 2.8, 0], az: -6, el: 4, dist: 31 }, lit: 'fit', look: {}, scene: 'resid',
    fig: "출력에서 얻은 적합 직선",
  },
  {
    kicker: '9.2', title: "기울기의 신뢰구간", sub: "<i>b</i> ± <i>t</i>*·<i>SE<sub>b</sub></i>, 자유도 <i>n</i> − 2",
    body: `
      <p class="lede">β에 대한 신뢰구간은 표본 기울기에 오차한계를 더하고 뺀 구간입니다.</p>
      <div class="eq">${tex(String.raw`b \pm t^*\,SE_b, \qquad df = n - 2`)}</div>
      <p><b>계산.</b> <i>n</i> = ${P.n}, df = ${M.DF}이고 95% 신뢰수준에서 <i>t</i>* = ${ts}입니다. 출력 결과에서:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}${f(O.b, 3)} &\pm ${ts}\,(${f(O.seB, 3)}) \\ = ${f(O.b, 3)} &\pm ${f(I95.me, 3)} = (${f(I95.lo, 3)},\ ${f(I95.hi, 3)})\end{aligned}`)}</div>
      <p><b>결론.</b> 이 학교 학생들의 공부 시간에 대한 시험 점수의 모회귀직선의 기울기가 ${f(I95.lo, 3)}에서 ${f(I95.hi, 3)} 사이의 구간에 포함된다고 95% 확신합니다. 즉, 공부 시간이 1시간 늘어날 때마다 평균 점수는 ${f(I95.lo, 2)}점에서 ${f(I95.hi, 2)}점 사이만큼 오릅니다.</p>
      <p><b>신뢰수준</b>은 방법에 관한 것입니다. 표본을 반복해서 뽑으면 이렇게 만든 구간 중 약 95%가 β를 포함합니다. 오른쪽에서는 ${M.NSTACK}개의 표본에서 만든 ${M.NSTACK}개의 구간 중 ${M.NSTACK - M.MISSES}개가 β를 포함합니다. 구체적인 구간 하나는 β를 포함하거나 포함하지 않거나 둘 중 하나입니다.</p>
      <p>그림은 신뢰수준을 80%에서 99%까지 바꿉니다. 수준이 높을수록 더 큰 <i>t</i>*가 필요하고 구간은 더 넓어집니다. 99%에서는 <i>t</i>* = ${ts99}이고 구간은 ${iv(I99)}입니다.</p>
      <p>완전한 답안은 절차(기울기에 대한 <i>t</i> 구간)를 밝히고, 조건을 확인하고, 계산한 뒤, 상황에 맞게 결론을 내립니다.</p>`,
    cam: { target: [ST.ci - 1.7, 2.6, 0], az: 0, el: 4, dist: 46 }, lit: 'interval', look: {}, scene: 'ci',
    fig: "β의 구간",
  },
  {
    kicker: '9.3', title: "구간으로 주장 뒷받침하기", sub: "주장된 기울기가 그럴듯한 값에 포함되는가?",
    body: `
      <p class="lede">신뢰구간 안의 값은 β의 그럴듯한 값입니다. 구간 밖의 값을 주장한다면 그 주장에 반하는 증거가 됩니다.</p>
      <p><b>관계가 있는가?</b> β = 0이면 공부 시간이 달라져도 평균 점수는 변하지 않습니다. 선형 관계가 없다는 뜻입니다. 0은 95% 구간 ${iv(I95)}에 없고, 구간 안의 모든 값은 양수입니다. 따라서 β > 0이라는 확실한 증거가 있습니다. 모집단에서 공부 시간이 많을수록 평균 점수가 높습니다.</p>
      <p>99%에서는 구간이 ${iv(I99)}입니다. 0이 포함되므로 이 수준에서는 0도 그럴듯한 값입니다. 관계가 없다는 것을 배제할 만큼 증거가 강하지 않습니다.</p>
      <p><b>주장.</b> 한 학원은 공부 시간 1시간이 평균 ${M.CLAIM}점의 가치가 있다고 말합니다. ${M.CLAIM}은 두 구간보다 모두 위에 있으므로, 이 주장에 반하는 확실한 증거가 있습니다. 실제 기울기는 더 작은 것으로 보입니다.</p>
      <p><i>C</i>% 구간과 α = 1 − <i>C</i>에서의 양측검정은 서로 일치합니다. 검정이 β = β<sub>0</sub>을 기각하는 것은 β<sub>0</sub>이 구간 밖에 있을 때, 그리고 그때에 한합니다. 구간은 기울기가 얼마나 클 수 있는지도 알려 줍니다.</p>
      <p><b>흔한 실수.</b> 구간 안의 값은 그럴듯한 값일 뿐 증명된 값이 아닙니다. “0이 구간에 있으므로 관계가 없다”는 틀렸습니다. 또 “β가 구간에 있을 확률이 95%이다”도 틀렸습니다. β는 고정된 값이고, 95%는 방법이 β를 포함하는 비율입니다.</p>`,
    cam: { target: [ST.ci - 5.4, 2.3, 0], az: 0, el: 4, dist: 28 }, lit: 'claims', look: {}, scene: 'ci',
    fig: "0이 그럴듯한가? 주장은 그럴듯한가?",
  },
  {
    kicker: '9.4', title: "기울기 검정 설정하기", sub: "H<sub>0</sub>: β = 0, 그리고 보이려는 대립가설",
    body: `
      <p class="lede">기울기에 대한 유의성 검정은 표본 기울기가 가설로 세운 값(보통 0)에서 우연이라고 보기에는 너무 멀리 떨어져 있는지를 묻습니다.</p>
      <p><b>가설</b>은 모집단의 기울기 β에 관한 것이며, <i>b</i>에 관한 것이 아닙니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}H_0\!&: \beta = 0 \\ H_a\!&: \beta > 0,\ \ \beta < 0\ \ \text{or}\ \ \beta \neq 0\end{aligned}`)}</div>
      <p>H<sub>0</sub>: β = 0은 선형 관계가 없다는 뜻입니다. 모든 <i>x</i>에서 <i>y</i>의 평균이 같습니다. β는 상황에 맞게 정의합니다. 예: “이 학교 모든 학생의 공부 시간에 대한 시험 점수의 모회귀직선의 기울기”. H<sub>a</sub>는 데이터를 보기 전에 문제에 따라 정합니다.</p>
      <p>교사는 점수와 공부 시간이 선형 관계에 있는지 자체를 묻고 있으므로, α = 0.05에서 H<sub>a</sub>: β ≠ 0입니다. 절차는 <b>기울기에 대한 <i>t</i> 검정</b>이며, 9.2에서 확인한 것과 같은 LINER 조건을 씁니다.</p>
      <p><b>검정이 필요한 이유.</b> 오른쪽은 H<sub>0</sub>이 참인 세계입니다. 참된 직선은 평평하고, 표본은 우리와 같은 공부 시간과 같은 흩어짐으로 뽑습니다. 그래도 적합한 직선은 우연히 기웁니다. 이런 표본 ${M.NNULL}개 중 ${M.NULL_STEEP}개가 우리 표본만큼 가파른 기울기(${f(O.b, 3)})를 양쪽 방향 모두 합쳐서 보였습니다. H<sub>0</sub>이 참이라면 우리의 기울기는 드문 값입니다.</p>
      <p>H<sub>0</sub>은 주장된 기울기처럼 다른 값 β = β<sub>0</sub>을 쓸 수도 있습니다. 이때 검정은 0 대신 β<sub>0</sub>을 넣는 것 외에는 같습니다.</p>`,
    cam: { target: [ST.nul + 0.4, 2.8, 0], az: 4, el: 5, dist: 30 }, lit: 'nullfan', look: {}, scene: 'nul',
    fig: "β = 0인 세계",
  },
  {
    kicker: '9.5', title: "기울기 검정 수행하기", sub: "<i>t</i> = (<i>b</i> − β<sub>0</sub>)/<i>SE<sub>b</sub></i>, 그리고 <i>t</i> 분포에서 구한 <i>P</i>",
    body: `
      <p class="lede">검정통계량은 표본 기울기가 가설로 세운 기울기에서 표준오차의 몇 배만큼 떨어져 있는지를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`t = \frac{b - \beta_0}{SE_b} = \frac{${f(O.b, 3)} - 0}{${f(O.seB, 3)}} = ${f(M.T_OBS, 2)}`)}</div>
      <p>df = <i>n</i> − 2 = ${M.DF}입니다. 출력에는 반올림하지 않은 <i>b</i>와 <i>SE<sub>b</sub></i>로 계산한 T = ${O.t}가 나옵니다. 어느 쪽을 써도 괜찮습니다.</p>
      <p><b>P값</b>은 H<sub>0</sub>이 참일 때 적어도 이만큼 극단적인 <i>t</i>가 나올 확률입니다. H<sub>a</sub>가 양측이므로 두 꼬리를 모두 셉니다. <i>P</i> = 2<i>P</i>(<i>t</i> ≥ ${O.t}) = ${O.p.toFixed(3)}이며, 출력과 같습니다. 그림에서는 9.4의 귀무 표본들이 <i>t</i> 값을 <i>t</i> 곡선 위에 떨어뜨립니다. ${M.NNULL}개 중 ${M.NULL_EXTREME}개(${(M.NULL_EXTREME / M.NNULL).toFixed(3)})가 빨간 꼬리에 놓입니다.</p>
      <p><b>해석.</b> 모집단에서 공부 시간과 점수 사이에 선형 관계가 없다고 가정하면, 우연만으로 표본 기울기가 0에서 ${f(O.b, 3)}만큼 또는 그 이상 떨어질 확률은 ${O.p.toFixed(3)}입니다.</p>
      <p><b>결론.</b> <i>P</i> = ${O.p.toFixed(3)} < α = 0.05이므로 H<sub>0</sub>을 기각합니다. 이 학교 학생들의 공부 시간과 시험 점수 사이에 선형 관계가 있다는 확실한 증거가 있습니다.</p>
      <p><b>흔한 실수.</b> “H<sub>0</sub>을 채택한다”고 하면 안 됩니다. 기각하지 못한다고 해야 합니다. P값은 H<sub>0</sub>이 참일 확률이 아닙니다. 또 이 학생들은 스스로 공부 시간을 정했습니다. 이것은 관찰 연구이므로 연관성을 보여 줄 뿐, 더 많이 공부해서 점수가 높아졌다는 <i>인과</i>를 보여 주지는 않습니다. 인과는 무작위 실험만이 뒷받침합니다.</p>`,
    cam: { target: [ST.tdist, 2.4, 0], az: 0, el: 4, dist: 35 }, lit: 'pvalue', look: {}, scene: 'tdist',
    fig: "우리의 t는 얼마나 멀리 있을까?",
  },
  {
    kicker: '9.5', title: "단측 검정, 다른 주장, 오류", sub: "출력된 P값이 답이 아닐 때",
    body: `
      <p class="lede">출력의 T와 P는 β = 0에 대한 양측검정이라는 한 가지 질문에 답합니다. 다른 질문에는 한 단계가 더 필요합니다.</p>
      <p><b>단측검정.</b> H<sub>a</sub>: β > 0이면 P값은 한쪽 꼬리입니다. <i>b</i>가 H<sub>a</sub>가 예측한 쪽에 있으면 출력된 P를 반으로 나눕니다. ${O.p.toFixed(3)}/2 = ${M.P_ONE.toFixed(4)}입니다. <i>b</i>가 반대쪽에 있으면 P값은 1에서 그 값을 뺀 값이 되고, H<sub>a</sub>를 뒷받침하는 증거는 없습니다.</p>
      <p><b>다른 β<sub>0</sub>.</b> 학원의 주장을 검정하려면 H<sub>0</sub>: β = ${M.CLAIM}, H<sub>a</sub>: β < ${M.CLAIM}으로 놓고 <i>t</i>를 직접 계산합니다.</p>
      <div class="eq">${tex(String.raw`t = \frac{${f(O.b, 3)} - ${M.CLAIM}}{${f(O.seB, 3)}} = ${f(M.T_CLAIM, 2)}`)}</div>
      <div class="eq">${tex(String.raw`P = P(t \le ${f(M.T_CLAIM, 2)}) = ${(M.P_CLAIM / 2).toFixed(4)}`)}</div>
      <p>df = ${M.DF}에서, 참된 기울기가 ${M.CLAIM}보다 작다는 강한 증거가 있습니다. 9.3의 구간이 보여 준 것과 같습니다.</p>
      <p><b>검정과 구간의 일치.</b> <i>P</i> = ${O.p.toFixed(3)} < 0.05이고, 95% 구간은 0을 제외합니다. <i>P</i> = ${O.p.toFixed(3)} > 0.01이고, 99% 구간은 0을 포함합니다.</p>
      <p><b>오류.</b> 여기서 <b>제1종 오류</b>는 모집단에서는 관계가 없는데 공부 시간과 점수가 선형 관계라고 결론 내리는 것이며, 그 확률은 α입니다. <b>제2종 오류</b>는 실제로 있는 관계를 놓치는 것입니다. 표본이 크고, <i>x</i>의 퍼짐이 크고, α가 클수록 제2종 오류는 줄어듭니다.</p>`,
    cam: { target: [ST.tdist + 0.6, 2.0, 0], az: 0, el: 4, dist: 34 }, lit: 'tstat', look: {}, scene: 'tdist',
    fig: "t 바깥쪽 꼬리",
  },
  {
    kicker: '9.6', title: "추론 방법 선택하기", sub: "질문에 맞는 방법 고르기",
    body: `
      <p class="lede">이 과정의 모든 절차는 한 가지 종류의 질문에 답합니다. 데이터에 대한 세 가지 질문으로 절차를 고를 수 있습니다.</p>
      <p><b>1. 무엇을 측정했는가?</b> 개체마다 하나의 범주(비율, 도수), 하나의 수(평균), 또는 개체마다 두 수(기울기). <b>2. 표본이나 집단은 몇 개이며,</b> 짝지어져 있는가? <b>3. 추정인가, 검정인가?</b> “얼마나 큰가…”나 “추정하라…”는 구간을, “확실한 증거가 있는가…”는 검정을 요구합니다.</p>
      <table class="data">
        <tr><th>절차</th><th>사용 상황</th></tr>
        <tr><td>1-prop <i>z</i></td><td>범주형 변수 하나, 표본 하나: <i>p</i></td></tr>
        <tr><td>2-prop <i>z</i></td><td>범주형 변수 하나, 집단 둘: <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>χ² 적합도</td><td>범주형 변수 하나, 전체 분포를 주장과 비교</td></tr>
        <tr><td>1-sample <i>t</i></td><td>양적 변수 하나, 표본 하나: μ</td></tr>
        <tr><td>paired <i>t</i></td><td>개체마다 두 번 측정: μ<sub>diff</sub></td></tr>
        <tr><td>2-sample <i>t</i></td><td>양적 변수 하나, 독립인 두 집단: μ<sub>1</sub> − μ<sub>2</sub></td></tr>
        <tr><td>χ² 동질성</td><td>범주형 변수 하나, 여러 개의 별개 표본 또는 처리</td></tr>
        <tr><td>χ² 독립성</td><td>한 표본의 범주형 변수 둘</td></tr>
        <tr><td>기울기에 대한 <i>t</i></td><td>양적 변수 둘, 선형 관계: β</td></tr>
      </table>
      <p><b>표현 속 단서:</b> “비율”, “퍼센트” → <i>z</i>, “평균” → <i>t</i>, 범주형 변수 사이의 “관계” → χ², 양적 변수 사이의 관계 → 기울기.</p>
      <p><b>흔한 실수.</b> 짝지은 데이터를 두 표본으로 분석하는 것(같은 사람을 두 번 측정하면 짝지은 자료입니다). 동질성과 독립성을 혼동하는 것은 설계에 따라 다릅니다. 표본이 여러 개인지 하나인지를 봅니다. 상관에 관한 질문에는 χ² 검정이 아니라 기울기 검정이 필요합니다.</p>`,
    cam: { target: [ST.choose + 1.1, 3.2, 0], az: 0, el: 6, dist: 39 }, lit: 'pick', look: {}, scene: 'choose',
    fig: "어떤 절차일까?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n = s => M.fanCount(M.fanT(M.clk(s, 'fan')));
export const PLATES = {
  popline: { text: "모집단 회귀직선 μ<sub>y</sub> = α + βx: x시간 공부한 이 학교 모든 학생의 평균 점수. 눈으로 볼 수 있도록 여기서 만들었지만, 실제로는 알 수 없습니다.", facts: () => [['α', `${P.alpha}`], ['β', `시간당 ${P.beta}점`]] },
  bells: { text: "공부 시간별 점수의 분포: 정규분포이고, 직선을 중심으로 하며, 모든 x에서 표준편차 σ가 같습니다. 기울기에 대한 추론이 가정하는 모형이 바로 이것입니다.", facts: () => [['σ', `${P.sigma}`], ...M.BELLS.slice(1, 4).map(x => [`${x}시간일 때의 평균`, `${M.mu(x)}`])] },
  sample: { text: `학생 ${P.n}명의 무작위 표본 하나. 각 점은 직선 위에서 나타나 자신의 점수로 미끄러져 갑니다. 해당 시간의 정규분포 곡선에서 뽑은 값입니다.`,
    facts: s => { const t = M.modelT(M.clk(s, 'model')); return [['drawn', `${M.DATA.x.filter((_, i) => M.drawn(i, t) > 0).length} of ${P.n}`], ["x̄(시간)", f(M.FIT.mx, 2)], ["ȳ(점수)", f(M.FIT.my, 2)]]; } },
  fit0: { text: "이 표본의 최소제곱직선. 기울기 b는 β를 추정합니다. 다른 표본을 뽑으면 다른 직선이 나옵니다.", facts: () => [['b', f(O.b, 3)], ['β', `${P.beta}`], ['a', f(O.a, 3)]] },
  fan: { text: `같은 시간에서 얻은 ${P.n}개 점수의 새 표본들과 각각의 적합 직선(빨강). 최근 몇 개는 회색입니다. 직선들은 참 직선 주위에서 기웁니다.`,
    facts: s => { const k = n(s), c = M.FAN[Math.max(k - 1, 0)]; return [['sample', `${k}`], ["이 표본의 기울기 b", f(c.b, 3)], ["이 표본의 SE_b", f(c.se, 3)]]; } },
  dotplot: { text: "공 하나는 표본 하나의 기울기입니다. 모두 합치면 b의 표본분포가 됩니다. β를 중심으로 한 정규분포이고, 표준편차는 σ_b = σ/(σ_x√n)입니다.",
    facts: s => { const k = n(s), bs = M.FAN.slice(0, k).map(q => q.b), m = bs.reduce((a, b) => a + b, 0) / Math.max(k, 1); return [['samples', `${k}`], ["지금까지 b의 평균", k ? f(m, 3) : '–'], ['β', `${P.beta}`], ['σ_b', f(M.SIGMA_B, 3)]]; } },
  data: { text: `학생 ${P.n}명: 공부 시간과 시험 점수.`, facts: () => [['n', `${P.n}`], ['r', R.toFixed(3)]] },
  fit: { text: "컴퓨터 출력에 나오는 최소제곱직선: 점수-hat = a + b(시간).", facts: () => [["a (Constant Coef)", f(O.a, 3)], ["b (Hours Coef)", f(O.b, 3)], ['S', f(O.s, 3)], ['R-Sq', `${O.r2}%`]] },
  resids: { text: "파란 막대는 잔차 y − ŷ로, 점이 직선보다 얼마나 위(+) 또는 아래(−)에 있는지를 나타냅니다.", facts: s => { const t = M.residT(M.clk(s, 'resid')), i = Math.min(Math.floor(t / M.RES_RUN.each), P.n - 1); return [['student', `${i + 1}`], ['hours', `${M.DATA.x[i]}`], ['residual', f(M.RES[i], 2)]]; } },
  residplot: { text: "x에 대한 잔차. 0 주위에 무늬 없는 띠 모양이면 직선이 잘 맞고(선형성) 모든 x에서 산포가 같다(등분산)는 뜻입니다. 곡선이나 부채꼴 모양이면 조건이 깨집니다.", facts: () => [["최대 |잔차|", f(maxRes, 2)], ['s', f(O.s, 3)]] },
  hist: { text: "잔차의 히스토그램: 봉우리가 하나이고, 거의 대칭이며, 뚜렷한 이상치가 없습니다. 따라서 정규성 조건은 타당합니다.", facts: () => M.HIST.filter(h => h[2]).map(([a, b, c]) => [`${a} to ${b}`, `${c}`]) },
  sampdist: { text: "b를 중심으로 하고 퍼짐이 SE_b, df = n − 2인 t 곡선: 이 표본으로 볼 때 β가 있을 만한 곳입니다. 가운데 빨간 넓이가 신뢰수준입니다.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)]]; } },
  interval: { text: "b ± t*·SE_b. 신뢰수준이 높을수록 t*가 커지고 구간이 넓어집니다.", facts: s => { const I = M.interval(M.ciC(s)); return [['C', `${(100 * I.C).toFixed(1)}%`], ['t*', I.ts.toFixed(3)], ['interval', `${f(I.lo, 3)} to ${f(I.hi, 3)}`]]; } },
  claims: { text: `판단할 β의 두 값: 0(선형 관계 없음)과 ${M.CLAIM}(학원의 주장). 구간이 그 값을 포함하는 동안에만 그 값이 그럴듯합니다.`,
    facts: s => { const I = M.interval(M.ciC(s)), inn = v => v >= I.lo && v <= I.hi ? "구간 안: 그럴듯함" : 'outside'; return [['C', `${(100 * I.C).toFixed(1)}%`], ['0', inn(0)], [`${M.CLAIM}`, inn(M.CLAIM)]]; } },
  stack: { text: `같은 모집단에서 뽑은 ${M.NSTACK}개의 서로 다른 표본으로 만든 구간. 이런 구간의 약 95%가 β를 포함하며, 빨간 것은 β를 놓친 구간입니다.`, facts: () => [["β를 포함", `${M.NSTACK - M.MISSES} of ${M.NSTACK}`], ['β', `${P.beta}`]] },
  nullfan: { text: `β = 0인 모집단: ȳ에서의 수평선이고 산포는 s입니다. 여기서 같은 시간으로 뽑은 표본도 우연히 기운 직선이 나옵니다.`, facts: () => [["귀무 표본", `${M.NNULL}`], ["우리만큼 가파른 기울기", `${M.NULL_STEEP}`]] },
  ours: { text: "우리 표본과 그 적합 직선. H₀: β = 0이 참이라면 이 기울기는 드문 값입니다.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)]] },
  tcurve: { text: `df = n − 2 = ${M.DF}인 t 분포: β = 0일 때 t = b/SE_b의 표본분포. 여기서는 귀무 표본 ${M.NNULL}개에 맞춰 크기를 조정했습니다.`, facts: () => [['df', `${M.DF}`], ["95%의 t*", ts]] },
  pvalue: { text: "P-값: Hₐ가 β ≠ 0이므로 ±t 바깥의 양쪽 꼬리입니다. 값이 작습니다. β가 0이라면 우리 같은 데이터는 좀처럼 나오지 않습니다.", facts: () => [['t', `${O.t}`], ["P값(양측)", O.p.toFixed(3)], ["P값(단측)", M.P_ONE.toFixed(4)]] },
  tstat: { text: "우리의 t 통계량: 표본 기울기가 0보다 표준오차 몇 개만큼 위에 있는지를 나타냅니다.", facts: () => [['b', f(O.b, 3)], ['SE_b', f(O.seB, 3)], ["t = b/SE_b", f(M.T_OBS, 3)], ["T(출력)", `${O.t}`]] },
  nullts: { text: "9.4의 각 귀무 표본의 t 값을 t 곡선 위에 떨어뜨렸습니다. 빨간 것은 우리 값만큼 또는 그보다 멀리 있는 것으로, 그 비율이 P-값을 추정합니다.", facts: s => { const t = M.nullT(M.clk(s, 'tdist')), k = Math.min(Math.floor(t / M.NULL_RUN.each) + 1, M.NNULL); return [["귀무 표본", `${k}`], ["그만큼 극단적인", `${M.NULLS.slice(0, k).filter(q => Math.abs(q.t) >= M.T_OBS).length}`]]; } },
  question: { text: "시험에 나올 법한 문제. 무엇을 측정했는지, 몇 개의 집단인지, 추정을 묻는지 검정을 묻는지 읽어 보세요.", facts: s => [['now', M.CASES[M.caseAt(M.clk(s, 'choose'))][0]]] },
  pick: { text: "이 과정의 아홉 가지 절차: 범주형 데이터에는 비율과 χ², 평균에는 t, 두 양적 변수에는 기울기 검정.", facts: s => [['fits', M.PROCS[M.CASES[M.caseAt(M.clk(s, 'choose'))][1]][0]]] },
};
