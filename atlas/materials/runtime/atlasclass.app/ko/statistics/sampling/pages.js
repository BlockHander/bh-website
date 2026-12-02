// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "5장", title: "표본분포", sub: "통계량이 변하는 방식",
    body: `
      <p class="lede">무작위 표본으로 계산한 통계량은 표본마다 달라집니다. <b>표본분포</b>는 얼마나, 어떤 양상으로 달라지는지를 알려 줍니다.</p>
      <p>위쪽 보드는 모집단입니다. 큰 학교의 모든 학생이 지난여름에 읽은 책의 수입니다. 오른쪽으로 치우쳐 있고, 평균은 μ = ${M.MU.toFixed(2)}권, 표준편차는 σ = ${M.SIGMA.toFixed(2)}권입니다.</p>
      <p>한 번에 학생 열 명을 무작위로 뽑습니다(빨간색). 이들의 평균 ${xbar}은 원뿔이 균형을 잡는 지점이며, 아래 점도표에 떨어집니다. 표본이 ${D.k}개 쌓이면 평균들의 중심은 ${M.DRAW_SUM.mean.toFixed(2)}로 μ에 가깝고, 표준편차는 ${M.DRAW_SUM.sd.toFixed(2)}에 불과합니다. 평균들이 쌓인 모양은 모집단보다 훨씬 대칭에 가깝습니다.</p>
      <p>이 단원은 바로 그 쌓인 모양을 다룹니다. 표본이 왜 서로 다른지, 정규 모형이 그것에 대해 무엇을 말해 주는지, 그리고 ${phat}와 ${xbar}의 표본분포(각각, 그리고 차이로서)의 중심, 퍼짐, 모양을 배웁니다. 이는 앞으로 나올 모든 신뢰구간과 검정의 바탕입니다.</p>
    `,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "표본을 거듭 뽑아 보기",
  },
  {
    kicker: '5.1', title: "왜 내 표본은 네 표본과 다를까?", sub: "표본 변동성",
    body: `
      <p class="lede">같은 모집단에서 뽑은 서로 다른 무작위 표본은 통계량의 값이 서로 다릅니다. 이것이 <b>표본 변동성</b>이며, 실수가 아닙니다.</p>
      <p>도입부의 모집단에서 학생 ${D.n}명씩 뽑은 처음 ${M.FIRST}개의 표본과 그 평균입니다.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>표본</th><th>읽은 책 수</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>어떤 표본도 모평균 μ = ${M.MU.toFixed(2)}와 정확히 같지 않습니다. 각각 우연만으로 차이가 납니다. 어떤 학생이 뽑히는지가 무작위이므로 통계량도 무작위입니다.</p>
      <p>이 변동에는 패턴이 있습니다. 많은 표본에 걸쳐 ${xbar}의 값은 μ 주위에 모이고, 표본이 클수록 더 촘촘히 모입니다. 이 패턴을 알면 표본 결과가 참값에서 얼마나 떨어져 있을 가능성이 큰지, 따라서 어떤 결과가 놀라운지를 말할 수 있습니다.</p>
      <p>무작위 추출이 있어야 이 패턴을 예측할 수 있습니다. 한 학급의 학생처럼 편의 표본은 매번 같은 방향으로 치우칠 수 있고, 어떤 공식으로도 얼마나 치우쳤는지 알 수 없습니다.</p>
    `,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "한 번에 학생 열 명",
  },
  {
    kicker: '5.1', title: "단순한 우연일까?", sub: "시뮬레이션으로 확률 추정하기",
    body: `
      <p class="lede"><b>시뮬레이션</b>은 우연 과정을 여러 번 흉내 냅니다. 어떤 일이 일어난 반복의 비율이 그 확률의 추정값입니다.</p>
      <p>한 시의회가 유권자의 절반, <i>p</i> = ${S.p}이 새 공원을 지지한다고 주장합니다. 무작위로 뽑은 유권자 ${S.n}명 중 ${S.obs}명이 찬성했습니다: ${phat} = ${M.SIM_OBS.toFixed(3)}. 주장이 사실이라면, 이것은 우연만으로 쉽게 나올 수 있는 값보다 큰 것일까요?</p>
      <p><b>모형.</b> 각 유권자는 확률 ${S.p}로 찬성합니다(동전 던지기, 또는 무작위 숫자: 0–4는 찬성, 5–9는 반대). 한 번의 시행은 유권자 ${S.n}명이며, ${phat}을 기록합니다. 이를 ${S.k}번 반복합니다. 그림이 이를 실행하며, 빨간 공이 찬성입니다.</p>
      <p><b>결과.</b> 시뮬레이션한 표본 ${S.k}개 중 ${M.SIM_TAIL}개에서 ${phat} ≥ ${M.SIM_OBS.toFixed(3)}가 나왔으므로, 추정 확률은 ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}입니다. (정확한 이항 확률은 ${M.SIM_EXACT.toFixed(3)}입니다.)</p>
      <p><b>결론.</b> 유권자의 절반이 공원을 지지한다면, 이만큼 높은 결과는 약 ${Math.round(100 * M.SIM_EST)}%의 경우에만 나옵니다. 이는 드문 일이므로, 이 표본은 절반보다 많은 유권자가 지지한다는 어느 정도의 증거가 됩니다. 그렇다고 주장이 틀렸다는 증명은 아닙니다. 가능성이 낮은 결과도 일어납니다.</p>
      <p>${S.k}을 다시 실행하면 개수가 조금 다르게 나올 것입니다. 반복 횟수가 많을수록 확률을 더 잘 추정합니다.</p>
    `,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "주장이 참이라면",
  },
  {
    kicker: '5.2', title: "정규분포 다시 보기", sub: "넓이와 경계값",
    body: `
      <p class="lede">정규분포에서 확률은 곡선 아래의 넓이입니다. 표준화한 다음 넓이를 구하세요.</p>
      <p>한 과수원 사과의 무게는 근사적으로 정규분포를 따르며, μ = ${A.mu} g, σ = ${A.sigma} g입니다. <b>z점수</b>는 어떤 값이 평균에서 표준편차의 몇 배만큼 떨어져 있는지를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>넓이.</b> 무게가 ${A.a} g과 ${A.b} g 사이인 사과의 비율은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>사과의 약 ${pct(M.P_AB)}입니다(빨간색). ${A.b} g보다 무거운 사과는 ${M.P_OVER_B.toFixed(3)}입니다.</p>
      <p><b>기준값.</b> 가장 무거운 10%에 들려면 사과가 얼마나 무거워야 할까요? 아래쪽 넓이가 0.90인 z는 ${f(M.Z_TOP)}이므로, <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g입니다(파란색).</p>
      <p>시험에서는 풀이 과정을 보여야 합니다. 분포와 그 모수, 경계값과 구하려는 넓이를 쓰거나, 이름을 붙인 그림을 그리세요. normalcdf(…)와 같은 계산기 명령어만 쓰면 점수를 받지 못합니다.</p>
    `,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "넓이로서의 확률",
  },
  {
    kicker: '5.2', title: "모수와 통계량", sub: "고정된 수와 무작위 수",
    body: `
      <p class="lede"><b>모수</b>는 모집단을 나타내고, <b>통계량</b>은 표본을 나타냅니다. 통계량은 모수를 추정하는 데 쓰입니다.</p>
      <table class="data">
        <tr><th></th><th>모수</th><th>통계량</th></tr>
        <tr><td>평균</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>표준편차</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>비율</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>과수원 전체 사과의 평균 무게 μ = ${A.mu} g(파란색)은 모수입니다. 고정된 하나의 수이며 대개 알 수 없습니다. 사과 ${M.APS.n}개의 무작위 표본에서는 ${xbar} = ${M.APS_M[0].toFixed(1)} g, <i>s</i> = ${M.APS_S[0].toFixed(1)} g이 나왔고, 이들은 통계량입니다. 다음 표본에서는 ${xbar} = ${M.APS_M[1].toFixed(1)} g이 나왔습니다.</p>
      <p>표본이 무작위이므로 통계량은 확률변수입니다. 같은 크기의 가능한 모든 표본에서 통계량이 취하는 값들의 확률분포가 그 통계량의 <b>표본분포</b>입니다.</p>
      <p>구별하는 방법: 그 수가 모집단 전체에서 나왔는지(모수), 가지고 있는 데이터에서 나왔는지(통계량) 물어보세요. 모수는 그리스 문자 또는 <i>p</i>를 쓰고, 통계량은 로마자 또는 모자(^) 기호를 씁니다.</p>
    `,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ는 그대로, x̄는 변한다",
  },
  {
    kicker: '5.3', title: "중심극한정리", sub: "평균은 정규분포에 가까워진다",
    body: `
      <p class="lede"><b>중심극한정리</b>(CLT): <i>n</i>이 충분히 크면, 모집단의 모양과 관계없이 ${xbar}의 표본분포는 근사적으로 정규분포입니다.</p>
      <p>그림은 도입부의 치우친 모집단에서 각 크기별로 무작위 표본 ${M.CLT.k}개를 뽑아 그 평균을 그립니다.</p>
      <table class="data">
        <tr><th><i>n</i></th><th>${xbar}들의 평균</th><th>${xbar}들의 표준편차</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>세 가지가 동시에 성립합니다. 중심은 μ = ${M.MU.toFixed(2)}에 머뭅니다. 퍼짐은 σ/√<i>n</i>처럼 줄어듭니다. 그리고 모양이 변합니다. <i>n</i> = ${firstSum.n}일 때 평균들은 아직 오른쪽으로 치우쳐 있고, <i>n</i> = ${lastSum.n}일 때는 빨간 정규곡선이 평균들에 꼭 맞습니다.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>얼마나 커야 충분한지는 모집단에 따라 다릅니다. 더 치우칠수록 <i>n</i>이 더 커야 합니다. AP의 경험 법칙은 <i>n</i> ≥ 30입니다.</p>
      <p>흔한 실수: CLT는 데이터가 아니라 ${xbar}의 분포에 관한 것입니다. 치우친 모집단에서 뽑은 큰 표본은 여전히 치우쳐 보입니다. 정규 모양으로 쌓이는 것은 그런 표본 여러 개의 평균입니다.</p>
    `,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "비대칭에서 정규로",
  },
  {
    kicker: '5.4', title: "편향된 점추정량과 불편 점추정량", sub: "겨냥과 정밀도",
    body: `
      <p class="lede">모수를 추정하는 데 쓰는 통계량이 <b>점추정량</b>입니다. 표본분포의 평균이 모수와 같으면 <b>불편</b>(unbiased)이라고 합니다.</p>
      <p>각 과녁은 하나의 추정량을 나타냅니다. 파란 과녁 중심은 모수이고, 각 화살은 무작위 표본 하나에서 나온 추정값입니다.</p>
      <p><b>편향</b>은 중심에 관한 것입니다. 위쪽 두 추정량은 과녁 중심에 모입니다. 불편입니다. 아래쪽 두 추정량은 표본마다 한쪽으로 치우쳐 떨어집니다. 편향되어 있습니다.</p>
      <p><b>변동성</b>은 퍼짐에 관한 것입니다. 추정값이 표본마다 얼마나 흩어지는지입니다. 왼쪽 두 추정량은 변동이 작고, 오른쪽 두 추정량은 큽니다. 가장 좋은 추정량(빨간색)은 편향과 변동성이 모두 낮습니다.</p>
      <p>${xbar}은 μ의 불편추정량이고 ${phat}은 <i>p</i>의 불편추정량입니다. 5.3에서 ${xbar}들은 모든 <i>n</i>에서 μ를 중심으로 모였습니다. 표본 최댓값은 모집단 최댓값에 대해 편향되어 있습니다. 더 클 수는 없고, 대개 더 작기 때문입니다.</p>
      <p><b>표본이 클수록 변동성은 줄지만 편향은 줄지 않습니다.</b> 5.3에서 ${xbar}의 표준편차는 <i>n</i> = ${M.N_SMALL.n}일 때 ${M.N_SMALL.sd.toFixed(2)}에서 <i>n</i> = ${M.N_LARGE.n}일 때 ${M.N_LARGE.sd.toFixed(2)}으로 줄었습니다. 그러나 자발적 응답 조사처럼 편향된 방법은 아무리 많은 사람이 답해도 편향된 채로 남습니다. 빗나가는 것이 더 정밀해질 뿐입니다.</p>
    `,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "겨냥과 퍼짐",
  },
  {
    kicker: '5.5', title: "p̂의 표본분포", sub: "중심 p, 퍼짐 √(p(1 − p)/n)",
    body: `
      <p class="lede">표본비율 ${phat}의 표본분포는 평균이 <i>p</i>이고, 표준편차는 <i>n</i>이 커질수록 줄어듭니다.</p>
      <p>학생 ${P.N.toLocaleString('en-US')}명인 한 학군에서 ${P.p * 100}%가 걸어서 등교합니다(빨간 구슬). 그림은 학생 ${P.n}명씩 무작위 표본을 뽑아 각 표본의 ${phat}을 점도표에 떨어뜨립니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>${phat}의 평균</th><th>${phat}의 표준편차</th></tr>
        <tr><td>시뮬레이션한 표본 ${P.k}개</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>공식</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>표준편차 해석하기.</b> 이 학군에서 학생 ${P.n}명의 무작위 표본을 뽑으면, 걸어서 등교하는 표본비율은 참비율 ${P.p}에서 보통 약 ${M.PROP_SD.toFixed(3)}만큼 벗어납니다.</p>
      <p><i>n</i>이 제곱근 안에 있으므로, 표본 크기를 4배로 하면 표준편차는 절반이 됩니다. ${4 * P.n}명의 표본이라면 ${(M.PROP_SD / 2).toFixed(4)}이 됩니다.</p>
    `,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "한 번 또 한 번 떠내기",
  },
  {
    kicker: '5.5', title: "p̂가 근사적으로 정규분포일 때", sub: "10% 조건과 큰 수 조건",
    body: `      <p class="lede">두 가지 조건이 충족되면 ${phat}에 공식과 정규모형을 사용할 수 있습니다. 계산하기 전에 상황에 맞게 두 조건을 모두 확인하세요.</p>
      <p><b>10% 조건.</b> 비복원추출에서는 <i>n</i> ≤ 모집단의 10%이면 추출이 거의 독립이라고 볼 수 있습니다. 여기서는 ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}이므로 σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)}를 사용할 수 있습니다.</p>
      <p><b>큰 수 조건.</b> <i>np</i> ≥ 10이고 <i>n</i>(1 − <i>p</i>) ≥ 10이면 표본분포는 근사적으로 정규분포입니다. 여기서 ${P.n}(${P.p}) = ${M.PROP_NP}, ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}로 둘 다 10 이상입니다. 값이 더 작으면 분포는 0 또는 1 중 가까운 쪽 끝에서 멀어지는 방향으로 치우칩니다.</p>
      <p><b>확률.</b> ${P.n}명의 표본에서 걸어서 등교하는 학생이 ${P.cut * 100}% 이상일 확률은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>색칠한 꼬리 부분입니다. 시뮬레이션한 ${P.k}개의 표본 중 ${Math.round(M.PROP_SIMTAIL * P.k)}개에서 ${phat} ≥ ${P.cut}였고: ${M.PROP_SIMTAIL.toFixed(2)}로 모형과 가깝습니다.</p>
      <p>이 조건들에서는 ${phat}이 아니라 모수 <i>p</i>를 사용하세요. 표본분포는 참된 비율을 중심으로 합니다.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "p̂의 정규 모형",
  },
  {
    kicker: '5.6', title: "표본비율의 차", sub: "비율로 두 집단 비교하기",
    body: `      <p class="lede">독립인 두 임의표본에서 차이 ${phat}<sub>1</sub> − ${phat}<sub>2</sub>는 <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>를 중심으로 하는 고유한 표본분포를 가집니다.</p>
      <p>지구 1은 5.5의 그 지구입니다. ${P.p * 100}%가 걸어서 등교하고, 표본 크기는 ${PD.n1}입니다. 지구 2에서는 ${PD.p2 * 100}%가 걸어서 등교하고, 표본 크기는 ${PD.n2}입니다. 표본 한 쌍마다 차이(빨간 막대)가 하나 생기고, 이것이 점도표에 쌓입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>차이일 때도 분산은 더해집니다. 우연에 의한 독립적인 두 원인이 있으므로 차이는 각각보다 더 크게 변합니다. 표준편차는 더해지지 않고, 분산이 더해집니다.</p>
      <p><b>조건.</b> 독립인 임의표본이어야 하고, 각 표본은 모집단의 10% 미만이어야 하며, 네 개의 수가 모두 10 이상이어야 합니다: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. 그러면 표본분포는 근사적으로 정규분포입니다.</p>
      <p><b>확률.</b> 지구 2의 표본에서 비율이 더 높게 나올 확률은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>지구 1에 걸어서 등교하는 학생이 실제로 더 많은데도 약 ${Math.round(100 * M.PD_LESS0)}%의 경우에 그렇게 됩니다. 그림에서는 ${PD.k}개의 차이 중 ${Math.round(M.PD_SIMLESS * PD.k)}개가 0보다 작았습니다.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "표본 둘, 차이 하나",
  },
  {
    kicker: '5.7', title: "x̄의 표본분포", sub: "중심 μ, 퍼짐 σ/√n",
    body: `      <p class="lede">표본평균 ${xbar}의 표본분포는 평균이 μ이고 표준편차가 σ/√<i>n</i>입니다.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>과수원의 사과가 N(${X.mu}, ${X.sigma})을 따를 때, 임의로 뽑은 ${X.n}개 표본의 평균 무게는 표준편차가 ${M.XB_SE} g입니다. 빨간 곡선은 모집단의 3분의 1 너비입니다.</p>
      <p><b>모양.</b> 모집단이 정규분포이면 ${xbar}는 어떤 <i>n</i>에서도 정규분포입니다. 그렇지 않으면 <i>n</i> ≥ 30일 때 중심극한정리에 의해 ${xbar}는 근사적으로 정규분포입니다. 치우쳤거나 알 수 없는 모집단에서 작은 표본을 뽑으면 둘 다 성립하지 않으므로 정규분포 계산은 정당화되지 않습니다. 표준편차 공식에도 10% 조건이 필요합니다.</p>
      <p><b>확률.</b> ${X.cut} g보다 무거운 사과 하나는 <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}입니다. ${X.n}개의 평균이 ${X.cut} g보다 클 때는 <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}입니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>무거운 사과 하나는 흔하지만, ${X.n}개의 평균이 무거운 경우는 드뭅니다. 표본 안에서 가벼운 사과와 무거운 사과가 서로 상쇄되기 때문입니다. 가장 흔한 실수는 ${xbar}에 대한 문제인데도 σ로 나누는 것입니다.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "√n배만큼 좁아진다",
  },
  {
    kicker: '5.8', title: "표본평균의 차", sub: "평균으로 두 집단 비교하기",
    body: `      <p class="lede">두 모집단에서 독립인 임의표본을 뽑으면 ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub>의 평균은 μ<sub>1</sub> − μ<sub>2</sub>이고, 분산은 두 분산의 합입니다.</p>
      <p>품종 A 사과의 무게는 N(${MD.A.mu}, ${MD.A.sigma}) g을 따르고, 품종 B는 N(${MD.B.mu}, ${MD.B.sigma})을 따릅니다. A ${MD.A.n}개와 B ${MD.B.n}개를 임의로 뽑아 평균을 비교합니다(위쪽 판의 빨간 막대).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>모양.</b> 두 모집단이 모두 정규분포이므로 차이도 정규분포입니다. 그렇지 않으면 중심극한정리를 쓰기 위해 각 표본의 <i>n</i>이 30 이상이어야 합니다. 또한 각 표본은 모집단의 10% 미만이어야 하고, 표본끼리 서로 독립이어야 합니다.</p>
      <p><b>확률.</b> B 표본의 평균이 더 무겁게 나올 확률은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>드문 일입니다. 이 표본 크기에서는 더 무거운 품종이 거의 항상 더 무거운 평균을 보입니다. 표본이 작아지면 빨간 곡선은 더 넓어지고 색칠한 넓이는 더 커집니다.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "평균 둘, 차이 하나",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `학교 전체 학생을 지난여름에 읽은 책의 수로 나타낸 것입니다. 대부분은 적게 읽고 몇몇은 많이 읽어서 오른쪽으로 치우쳤습니다. 평균 μ(파란색)는 긴 꼬리 때문에 봉우리보다 오른쪽으로 끌려갑니다.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["읽은 값 없음", `${M.POP.pct[0]}%`]] },
  tray: { text: `임의로 뽑은 학생 ${D.n}명입니다. 각 공은 그 학생이 읽은 책의 수에 놓입니다. 원뿔은 표본평균 x̄로, 표본이 균형을 이루는 지점입니다.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `${D.k}개 모두 뽑음`]]; } },
  xbars: { text: `표본 하나당 점 하나, 그 표본의 평균입니다. 점들은 μ(파란색)를 중심으로 모이고 모집단보다 훨씬 덜 퍼집니다. 이것이 x̄의 표본분포이며, 표본 하나씩 쌓아 만들어집니다.`,
    facts: s => { const { i } = drawNow(s); return [["지금까지의 평균", `${i}`], ["그 평균", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["그 표준편차", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `주장을 반영해 만든 유권자 ${S.n}명의 모의 표본입니다. 각 유권자는 확률 ${S.p}로 찬성(빨간색)합니다.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `모의 표본마다의 p̂입니다. p = ${S.p}일 때 우연만으로 나타나는 결과이며, 점들은 ${S.p} 근처에 모입니다.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["지금까지의 시행", `${i}`], ["p̂의 평균", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `실제 표본만큼 극단적이거나 더 극단적인 모의 표본들(p̂ ≥ ${M.SIM_OBS.toFixed(3)})입니다. 이 비율은 주장이 참일 때 그런 결과가 나올 확률의 추정값입니다.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["이상 또는 그 너머", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["정확한 값(이항분포)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `임의로 고른 사과 하나의 무게로, 근사적으로 정규분포입니다. 곡선 아래 전체 넓이는 1입니다.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `${A.a} g에서 ${A.b} g 사이의 사과입니다. 그 비율이 이 넓이입니다. 양 끝을 표준화하여 그 사이의 넓이를 구하세요.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `가장 무거운 10%의 사과는 이 선 너머에 있습니다. 거꾸로 계산하세요. 아래쪽 넓이 0.90에서 z를 구하고, x = μ + zσ를 구합니다.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `임의로 뽑은 사과 ${M.APS.n}개입니다. 각 공은 그 사과의 무게에 놓입니다. 몇 초마다 새 표본이 나옵니다.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["무게(g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `표본평균은 통계량입니다. 표본마다 달라지며 μ를 추정합니다.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `모평균은 모수입니다. 어떤 표본을 뽑아도 같은 하나의 고정된 수입니다.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `도입부의 모집단으로, 오른쪽으로 치우쳐 있습니다. 아래의 모든 히스토그램은 이 모집단의 표본으로 만든 것입니다.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `크기 ${c.n}인 임의표본 ${M.CLT.k}개의 평균을 히스토그램으로 나타내고, 평균 μ와 표준편차 σ/√${c.n}인 정규곡선을 겹쳤습니다. ${j === 0 ? "아직 비대칭입니다. n이 너무 작습니다." : j === 1 ? "이미 거의 대칭입니다." : "정규곡선이 잘 맞습니다. 중심극한정리가 작용합니다."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["지금까지의 표본", `${L}`], ["x̄의 평균", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["x̄의 표준편차", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "다트가 모수에서 벗어나 모여 있습니다. 모든 표본이 같은 방향으로 틀립니다." : "다트가 모수를 중심으로 모입니다."} ${t.sd > 0.4 ? "넓게 흩어져 있습니다. 추정값 하나하나가 크게 빗나갈 수 있습니다." : "촘촘하게 모입니다."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `구슬이 든 항아리로 나타낸 모집단입니다. 빨간색은 걸어서 등교하는 학생입니다. 항아리는 학생 ${P.N.toLocaleString('en-US')}명 전체를 뜻합니다.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `학생 ${P.n}명의 임의표본 하나입니다. 빨간색의 비율이 p̂입니다.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `지금까지 나온 모든 표본의 p̂입니다. p(파란색)를 중심으로 하고 표준편차는 √(p(1 − p)/n)에 가깝습니다.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["지금까지의 표본", `${i}`], ["p̂의 평균", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["p̂의 표준편차", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `큰 수 조건으로 정당화되는 정규모형 N(p, √(p(1 − p)/n))입니다. 색칠한 꼬리는 P(p̂ ≥ ${P.cut})입니다.`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `독립적으로 표본을 뽑은 두 지구입니다. 두 참된 비율의 차이는 ${f(M.PD_MU)}입니다.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `표본 한 쌍입니다. p̂₁(검은색)과 p̂₂(파란색)를 같은 눈금에 나타냈습니다. 둘 사이의 빨간 막대가 p̂₁ − p̂₂입니다.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `지금까지의 모든 표본 쌍에서 나온 차이입니다. p̂₁ − p̂₂의 표본분포입니다.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["지금까지의 쌍", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["공식으로 구한 표준편차", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `p̂₁ − p̂₂의 정규모형입니다. 0의 왼쪽 색칠한 넓이는 지구 2의 표본에서 더 높게 나올 확률입니다.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `사과 하나의 무게입니다. 색칠한 부분은 ${X.cut} g보다 무거운 사과입니다.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `사과 ${X.n}개의 평균 무게입니다. 중심은 같고 퍼짐은 3분의 1입니다. 색칠한 부분은 평균이 ${X.cut} g보다 큰 표본입니다.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `사과 ${X.n}개의 임의표본 하나(검은색)와 그 평균(빨간색)입니다. 값들은 모집단처럼 퍼지지만 평균은 거의 움직이지 않습니다.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["가장 가벼운 값, 가장 무거운 값", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `품종 A 사과 ${MD.A.n}개 표본의 평균입니다.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["이 A 표본의 x̄", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `품종 B 사과 ${MD.B.n}개 표본의 평균입니다.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["이 B 표본의 x̄", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: 두 모집단이 모두 정규분포이므로 정규분포입니다. 점들은 지금까지 나온 차이이고, 색칠한 넓이는 P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0)입니다.`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["이 차이", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
