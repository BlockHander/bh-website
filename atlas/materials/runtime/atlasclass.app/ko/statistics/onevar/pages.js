// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "1장", title: "일변량 데이터 탐구", sub: "모양, 중심, 퍼짐",
    body: `
      <p class="lede">통계학은 데이터에서 배우는 학문이며, 데이터는 달라지기 마련입니다.</p>
      <p>한 학급의 학생 ${M.N}명이 두 가지 질문에 답했습니다. 학교에 어떻게 오는지, 그리고 시간이 몇 분 걸리는지입니다. 그림에서 각 공은 학생 한 명이며, 그 학생의 통학 시간에 맞춰 수직선 위로 떨어집니다.</p>
      <p>똑같은 아침은 하나도 없습니다. 시간은 ${F.min}분에서 ${F.max}분까지 걸쳐 있고, 약 4분의 3이 ${F.q3}분 이하입니다. 어떤 값이 얼마나 자주 나타나는가 하는 이 양상이 변수의 <b>분포</b>입니다.</p>
      <p>점 아래에서는 <b>히스토그램</b>이 같은 시간을 ${M.BIN.w}분 간격의 구간으로 세고, 그 아래의 <b>누적 그래프</b>가 이를 차례로 더합니다.</p>
      <p>이 단원에서는 변수의 종류를 이름 붙이고, 표와 그래프로 나타내고, 분포를 <b>모양</b>, <b>중심</b>, <b>퍼짐</b>으로 설명하고, 각각을 수로 측정하며, 가장 쓸모 있는 모형인 <b>정규분포</b>로 마무리합니다.</p>
    `,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "마흔 번의 통학",
  },
  {
    kicker: '1.1', title: "통계학 입문", sub: "데이터에서 무엇을 알 수 있을까?",
    body: `
      <p class="lede">데이터는 <b>개체</b>에 대한 정보이고, <b>변수</b>는 개체마다 달라지는 특성입니다.</p>
      <p>여기서 개체는 학생 ${M.N}명입니다. 빨간 공은 학생 ${M.ONE + 1}으로, ${S1.mode}(으)로 이동하며 ${S1.time}분이 걸립니다. 학생 한 명은 데이터 세트의 한 행이고, 변수 하나는 한 열입니다.</p>
      ${tbl(['student', 'mode', "시간(분)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>통계적 질문</b>은 답에 변동이 있을 것을 전제로 합니다. “학생 ${M.ONE + 1}은 학교에 가는 데 얼마나 걸릴까?”는 답이 하나입니다. “이 학급 학생들은 학교에 가는 데 얼마나 걸릴까?”는 답이 ${M.N}개이며, 그 분포를 묻습니다.</p>
      <p>변동은 어디에나 있으므로 데이터에서 보이는 양상은 실제일 수도, 우연일 수도 있습니다. 통계학은 이 둘을 가려냅니다. 던지는 질문은 늘 같습니다. 누구를 측정했는가, 무엇을 측정했는가, 어떻게 측정했는가, 그리고 누구에 대해 무엇을 결론 내릴 수 있는가.</p>
      <p>이 ${M.N}개의 답은 이 학급을 설명합니다. 학교 전체 학생에 대한 결론을 내리려면 그들 중에서 뽑은 임의 표본이 필요합니다(3장).</p>
    `,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "학생 한 명, 한 행",
  },
  {
    kicker: '1.2', title: "변동의 언어", sub: "범주형 변수와 양적 변수",
    body: `
      <p class="lede"><b>범주형</b> 변수는 각 개체를 어떤 집단에 넣습니다. <b>양적</b> 변수는 각 개체에 세거나 측정할 수 있는 수를 줍니다.</p>
      <p>학생이 어떻게 이동하는지(도보, 자전거, 버스, 자동차)는 범주형입니다. 분 단위의 통학 시간은 양적입니다. 이 값으로는 계산이 의미가 있고, 값이 수직선 위에 놓입니다.</p>
      <p>그림에서는 같은 공 ${M.N}개가 두 보기 사이를 오갑니다. 수직선 위에서는 각자 자기 시간에 놓이고, 이동 수단별로 나누면 네 집단이 됩니다. 개체는 바뀌지 않고, 바라보는 변수만 바뀝니다.</p>
      <p>양적 변수는 <b>이산</b>(나열할 수 있는 개수: 형제자매 수)이거나 <b>연속</b>(구간 위의 측정값: 시간, 키)입니다.</p>
      <p><b>주의.</b> 수라고 해서 항상 양적인 것은 아닙니다. 우편번호나 등번호는 집단을 구별하는 이름표이고, 그 평균은 아무 의미가 없으므로 범주형입니다. 양적 변수도 묶으면 범주형이 될 수 있습니다. “20분보다 오래 걸리는가, 예 또는 아니오”처럼요.</p>
    `,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "변수 둘, 한 반",
  },
  {
    kicker: '1.3', title: "표로 범주형 변수 나타내기", sub: "도수와 상대도수",
    body: `
      <p class="lede"><b>도수분포표</b>는 각 범주와 그 개수를 나열합니다. <b>상대도수분포표</b>는 각 개수를 전체에 대한 비율로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "상대도수", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>상대도수의 합은 반올림 오차를 제외하면 1(또는 100%)입니다. 상대도수를 쓰면 크기가 다른 집단도 비교할 수 있습니다. 25명인 학급과 2000명인 학교도 각각 버스 이용자가 ${pc(M.REL.bus)}일 수 있습니다.</p>
      <p><b>상황 속에서.</b> 학생 ${M.N}명 중 ${M.COUNT.bus}명이 버스를 타며, 비율은 ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}입니다. 이 학급이 학교에 가는 가장 흔한 방법입니다.</p>
      <p>가장 흔한 범주를 범주형 변수의 <b>최빈값</b>이라고 합니다. 두 범주형 변수를 함께 나타내는 표인 이원표는 2장에서 다룹니다.</p>
    `,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "범주별로 세기",
  },
  {
    kicker: '1.4', title: "그래프로 범주형 변수 나타내기", sub: "막대그래프와 원그래프",
    body: `
      <p class="lede">A <b>막대그래프</b>는 각 범주를 도수 또는 상대도수만큼의 높이를 가진 막대로 나타냅니다. <b>원그래프</b>는 각 범주에 비율에 맞는 부채꼴을 줍니다.</p>
      <p>막대그래프의 막대는 서로 떨어져 있습니다. 범주 사이에는 눈금이 없고, 순서는 선택할 수 있기 때문입니다. 높이 순으로 늘어놓으면 가장 큰 범주를 쉽게 알아볼 수 있습니다.</p>
      <p>원그래프에서 부채꼴의 각도는 상대도수 × 360°입니다. 버스 부채꼴은 ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°입니다. 원그래프는 범주들이 하나의 전체를 이루고 모든 개체가 정확히 한 범주에만 속할 때에만 쓸 수 있습니다.</p>
      <p><b>범주형 분포 설명하기.</b> 도수가 가장 큰 범주와 가장 작은 범주를 말하고, 비율로 비교하며, 상황에 맞게 서술하세요. “학생의 ${pc(M.REL.bus)}가 버스를 타며 다른 어떤 방법보다 많고, ${pc(M.REL.walk, 1)}는 걸어서 등교합니다.”</p>
      <p><b>오해를 부르는 그래프.</b> 세로축이 0에서 시작하지 않는 막대그래프는 차이를 과장합니다. 높이뿐 아니라 면적과 깊이까지 달라지는 그림그래프와 3D 원그래프도 마찬가지입니다. 모양보다 먼저 눈금을 읽으세요.</p>
    `,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "막대와 부채꼴",
  },
  {
    kicker: '1.5', title: "그래프로 양적 변수 나타내기", sub: "점도표, 줄기-잎 그림, 히스토그램, 누적 그래프",
    body: `
      <p class="lede">양적 변수의 그래프는 수직선 위에 분포를 보여 줍니다. 값이 어디에 있고, 어떻게 모이고 퍼져 있는지 알 수 있습니다.</p>
      <p><b>점도표</b>는 각 개체를 그 값 위에 점 하나로 찍습니다. <b>줄기-잎 그림</b>은 각 값을 줄기(여기서는 십의 자리)와 잎(일의 자리)으로 나눕니다.</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>범례: 1 | 4는 14분을 뜻합니다. 둘 다 모든 값을 그대로 보여 줍니다.</p>
      <p><b>히스토그램</b>은 같은 폭의 구간(계급)에 들어가는 값의 개수를 셉니다. 여기서는 구간 폭이 ${M.BIN.w}분입니다. 눈금이 연속적이므로 막대끼리 붙어 있습니다. 정확히 15인 시간은 15 이상 20 미만 구간에 들어갑니다. 구간 폭에 따라 그림이 달라질 수 있으니, 세부 정보를 가리지 않으면서 모양이 드러나는 폭을 고르세요.</p>
      <p><b>누적 그래프</b>는 각 구간의 끝에서 그 값보다 작은 값의 비율을 나타냅니다. 백분위수를 읽을 수 있습니다. 학급의 ${pc(M.pctAt(M.PCT.t))}가 ${M.PCT.t}분 미만이 걸렸고, 그래프가 0.5를 지나는 곳이 중앙값으로 약 ${M.OGIVE_MED}분입니다.</p>
    `,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "그리는 네 가지 방법",
  },
  {
    kicker: '1.6', title: "양적 변수의 분포 설명하기", sub: "모양, 중심, 퍼짐, 특이한 점",
    body: `
      <p class="lede">분포는 <b>모양</b>, <b>중심</b>, <b>퍼짐</b>, 그리고 <b>특이한 점</b>으로 설명하며, 항상 자료의 상황에 맞게 서술합니다.</p>
      <p><b>모양.</b> <b>대칭</b>: 양쪽이 거의 거울처럼 같습니다. <b>오른쪽으로 치우침</b>: 큰 값 쪽으로 꼬리가 깁니다. <b>왼쪽으로 치우침</b>: 작은 값 쪽으로 꼬리가 깁니다. 치우침은 봉우리가 아니라 꼬리를 기준으로 이름 붙입니다. 봉우리의 수도 세 보세요. <b>단봉</b>, <b>쌍봉</b>(두 무리가 있는 경우로, 두 집단이 섞인 경우가 많음), <b>균일</b>(뚜렷한 봉우리 없음)이 있습니다.</p>
      <p><b>특이한 점.</b> <b>빈 구간</b>(값이 없는 구간), <b>군집</b>, 그리고 나머지에서 멀리 떨어진 값인 <b>이상치</b>가 있습니다.</p>
      <p><b>학급 자료 설명하기.</b> 통학 시간의 분포는 단봉이며 오른쪽으로 치우쳐 있고, ${PEAK.a}분에서 ${PEAK.b}분 사이에서 봉우리를 이룹니다. 중앙값은 약 ${F.med}분이고, 시간은 ${F.min}분부터 ${F.max}분까지 분포합니다. ${M.WHISK.hi}분에서 ${F.max}분 사이에는 빈 구간이 있고, ${F.max}분은 이상치일 수 있습니다.</p>
      <p>“약”이나 “대략” 같은 말이 여기에 어울립니다. 모양은 눈으로 판단하기 때문입니다. 1.7과 1.8에서는 중심과 퍼짐을 수치로 나타내고 이상치 판정 규칙을 배웁니다.</p>
    `,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "네 가지 모양",
  },
  {
    kicker: '1.7', title: "요약 통계량: 중심", sub: "평균, 중앙값, 그리고 어느 쪽이 영향을 덜 받는가",
    body: `
      <p class="lede"><b>평균</b>은 값들의 합을 값의 개수로 나눈 것입니다. <b>중앙값</b>은 값을 크기순으로 늘어놓았을 때 가운데 값입니다.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>학급 9명의 값을 순서대로 늘어놓으면 ${nineS.join(', ')}입니다. 평균은 ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)}분입니다. 중앙값은 9개 값 중 5번째인 ${M.NINE_MED}분입니다. 개수가 짝수이면 중앙값은 가운데 두 값의 평균입니다.</p>
      <p><b>평균은 균형점입니다.</b> 값들을 막대 위에 놓으면 <i>x̄</i>(빨강)에서 균형을 이루고, 양쪽의 거리가 서로 상쇄됩니다. 중앙값(파랑)은 개수만 셉니다. 양쪽에 값이 절반씩 있습니다.</p>
      <p><b>저항성.</b> 그림에서 ${top}분의 통학 시간이 ${top + M.SLIDE.by}까지 옮겨 갑니다. 평균은 따라 움직여 ${M.mean(nOut).toFixed(1)}분이 되지만, 중앙값은 ${M.median(nOut)}에 그대로 있습니다. 중앙값은 극단적인 값에 <b>저항적</b>이고, 평균은 그렇지 않습니다.</p>
      <p>따라서 오른쪽으로 치우친 분포에서는 평균이 꼬리 쪽으로 끌려가 중앙값보다 큽니다. 학급 전체에서 <i>x̄</i> = ${M.MEAN.toFixed(1)}이고 중앙값은 ${F.med}입니다. 왼쪽으로 치우치면 평균이 중앙값보다 작습니다. 치우친 분포나 이상치가 있는 분포에서는 중앙값을 제시하세요.</p>
    `,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "균형점",
  },
  {
    kicker: '1.7', title: "요약 통계량: 퍼짐", sub: "범위, IQR, 표준편차",
    body: `
      <p class="lede"><b>표준편차</b>는 값들이 평균에서 떨어진 전형적인 거리를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>편차(빨강)의 합은 0이고, 편차 제곱의 합은 ${M.SS.toFixed(2)}입니다. 이를 <i>n</i> − 1 = ${nine.length - 1}으로 나누면 <b>분산</b> <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}이고, 제곱근을 취하면 <i>s</i> = ${M.NINE_SD.toFixed(2)}분입니다.</p>
      <p><b>상황에 맞게 해석하세요.</b> 이 9개의 통학 시간은 평균 ${M.NINE_MEAN.toFixed(1)}분에서 보통 약 ${M.NINE_SD.toFixed(1)}분 정도 벗어납니다. <i>s</i>는 모든 값이 같을 때에만 0이며, 평균처럼 저항적이지 않습니다.</p>
      <p><b>범위</b>는 최댓값 − 최솟값입니다. <b>사분위수</b> Q<sub>1</sub>과 Q<sub>3</sub>은 아래쪽 절반과 위쪽 절반의 중앙값입니다(<i>n</i>이 홀수이면 중앙값 자체는 제외). <b>사분위범위</b> IQR = Q<sub>3</sub> − Q<sub>1</sub>은 가운데 절반의 퍼짐이며 저항적입니다. <i>p</i>번째 <b>백분위수</b>는 자료의 <i>p</i>%가 그 값보다 작은 값입니다.</p>
      <p>학급 전체에서는 범위 ${M.RANGE}, IQR ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)}분입니다.</p>
    `,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "평균으로부터의 편차",
  },
  {
    kicker: '1.7', title: "단위 바꾸기", sub: "모든 값에 더하거나 곱하기",
    body: `
      <p class="lede">모든 값에 상수를 더하면 중심은 이동하지만 퍼짐은 그대로입니다. 모든 값에 상수를 곱하면 둘 다 그 상수배가 됩니다.</p>
      <p>섭씨(°C)로 나타낸 10일 동안의 최고 기온을 <i>F</i> = 1.8<i>C</i> + 32로 화씨(°F)로 바꿉니다. 그림은 두 단계로 보여 줍니다. 먼저 모든 값에 × 1.8을 하면 점들이 서로 멀어지고, 다음으로 + 32를 하면 점들이 함께 이동합니다.</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p><i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0)일 때, 중심과 위치의 측도(평균, 중앙값, 사분위수, 백분위수)는 원래 값의 <i>a</i> + <i>b</i>배 꼴로 바뀝니다. 퍼짐의 측도(범위, IQR, 표준편차)는 <i>b</i>배가 되고 <i>a</i>의 영향은 받지 않습니다. 분산은 <i>b</i>²배가 됩니다. 모양은 변하지 않습니다.</p>
      <p><b>흔한 실수:</b> 표준편차에 32를 더하는 것입니다. 모든 값을 이동시키면 값들이 함께 움직이므로, 값들 사이의 거리와 평균에서의 거리는 그대로입니다.</p>
    `,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C에서 °F로",
  },
  {
    kicker: '1.8', title: "요약 통계량의 그래프 표현", sub: "상자그림과 1.5 × IQR 규칙",
    body: `
      <p class="lede"><b>상자그림</b>은 다섯 수 요약을 그립니다. Q<sub>1</sub>에서 Q<sub>3</sub>까지의 상자, 중앙값의 선, 그리고 이상값이 아닌 가장 작은 값과 가장 큰 값까지 뻗는 수염입니다.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>1.5 × IQR 규칙.</b> 어떤 값이 Q<sub>1</sub>보다 아래로, 또는 Q<sub>3</sub>보다 위로 1.5 × IQR를 넘게 벗어나면 <b>이상값</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>${f(M.FENCE.lo)}보다 작은 기록은 없고, ${M.OUTLIERS.join(', ')}은 ${f(M.FENCE.hi)}보다 크므로 이상값이며 따로 그려집니다. 오른쪽 수염은 이상값이 아닌 가장 큰 기록인 ${M.WHISK.hi}에서 멈춥니다. 일부가 쓰는 다른 규칙은 평균에서 표준편차 2배를 넘게 벗어난 값인데, 여기서는 ${(M.MEAN + 2 * M.SD).toFixed(1)}보다 큰 값입니다.</p>
      <p>상자그림은 비대칭을 보여 줍니다. 여기서는 오른쪽 수염이 더 길고 중앙값이 Q<sub>1</sub> 쪽에 가까우므로 기록은 오른쪽으로 치우쳐 있습니다. 나머지는 숨깁니다. 간격, 봉우리의 수, 그리고 <i>n</i>입니다. 길이의 사분의 일이 아니라 자료의 사분의 일마다 값의 약 사분의 일이 들어 있습니다.</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "다섯 수치와 울타리",
  },
  {
    kicker: '1.9', title: "양적 변수의 분포 비교하기", sub: "모양, 중심, 퍼짐, 이상치를 나란히 비교",
    body: `
      <p class="lede">분포를 비교하려면 같은 눈금 위에 그리고, 모양, 중심, 퍼짐, 특이한 점을 상황에 맞게 비교하는 표현으로 비교하세요.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>모양.</b> 버스 통학 시간은 대체로 대칭입니다. 자동차 통학 시간은 오른쪽으로 치우쳐 있고, ${M.CAR_OUT.join(', ')}분에 이상치가 있습니다(Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi}보다 큼).</p>
      <p><b>중심.</b> 버스 통학 시간의 중앙값 ${busF.med}분은 자동차 통학 시간의 중앙값 ${carF.med}분보다 ${busF.med - carF.med}분 더 깁니다.</p>
      <p><b>퍼짐.</b> 자동차 통학 시간이 더 크게 변합니다. IQR은 ${carF.q3 - carF.q1}분으로 ${busF.q3 - busF.q1}분보다 크고, 범위는 ${carF.max - carF.min}로 ${busF.max - busF.min}보다 큽니다.</p>
      <p>분포가 치우쳤거나 이상치가 있으면 중앙값과 IQR을 비교하세요. 숫자를 나열하는 것은 비교가 아닙니다. 어느 쪽이 더 큰지 말해야 합니다. 비교에 쓰는 그래프로는 나란한 점도표, 나란한 상자그림, 맞붙은 줄기-잎 그림, 같은 눈금에 쌓은 히스토그램이 있습니다.</p>
    `,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "버스 대 자동차",
  },
  {
    kicker: '1.10', title: "정규분포", sub: "경험적 규칙과 z점수",
    body: `
      <p class="lede"><b>정규분포</b>는 좌우 대칭이고 봉우리가 하나인 종 모양의 분포이다. 평균 μ와 표준편차 σ로 결정되며, N(μ, σ)로 나타낸다.</p>
      <p>성인 여성의 키는 cm 단위로 N(${H.mu}, ${H.sigma})에 가깝다. 히스토그램은 여성 ${H.n}명의 키이며, 넓이가 1이 되도록 그렸고 그 위에 정규곡선을 겹쳤다. μ와 σ는 모형 또는 모집단을 나타내고, <i>x̄</i>와 <i>s</i>는 데이터를 나타낸다(여기서는 ${M.H_MEAN.toFixed(1)}와 ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>경험적 법칙.</b> 정규분포에서는 값의 약 68%가 μ에서 1σ 이내에, 95%가 2σ 이내에, 99.7%가 3σ 이내에 있다.</p>
      ${tbl(['within', "1 SD", "2 SD", "3 SD"], [["정규 모형", '68%', '95%', '99.7%'], [`${H.n}명의 키`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>z점수.</b> <b>표준화 점수</b>는 어떤 값이 평균에서 표준편차의 몇 배만큼, 어느 방향으로 떨어져 있는지를 나타낸다.</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>키가 ${M.Z_EX.x} cm인 여성은 평균 키보다 표준편차 ${zEx.toFixed(2)}배만큼 위에 있다. z점수를 이용하면 척도가 다른 값끼리 비교할 수 있다. 표준화하면 평균 0, 표준편차 1인 분포가 되며, 이를 <b>표준정규분포</b>라고 한다.</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "정규분포 계산", sub: "넓이, 백분위수, 그리고 백분위수에 해당하는 값",
    body: `
      <p class="lede">정규 모형에서 어떤 구간에 속하는 값의 비율은 그 구간 위에서 곡선 아래의 넓이이다.</p>
      <p><b>어떤 값보다 작을 때.</b> 키가 ${M.CALC.below} cm보다 작은 여성의 비율은 얼마인가?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>여성의 약 ${pc(M.P_BELOW, 1)}가 ${M.CALC.below} cm보다 작다. 즉 ${M.CALC.below} cm는 약 ${Math.round(100 * M.P_BELOW)}번째 백분위수이다. 그보다 큰 비율은 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}이다.</p>
      <p><b>두 값 사이.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>백분위수로 값 구하기.</b> ${Math.round(M.CALC.pct * 100)}번째 백분위수는 왼쪽 넓이가 ${M.CALC.pct.toFixed(2)}인 지점이며, <i>z</i> = ${zP.toFixed(3)}이다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>시험에서 요구하는 대로 풀이 과정을 보이자. 분포와 그 모수를 밝히고, 경계와 구하려는 넓이를 표시하고(그림), z점수 또는 입력값을 표시한 계산기 명령(normalcdf: 하한 ${M.CALC.between[0]}, 상한 ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma})을 쓰고, 상황에 맞게 답한다.</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "넓이는 비율이다",
  },
  {
    kicker: '1.10', title: "정규 모형이 적절한가?", sub: "데이터의 정규성 확인",
    body: `
      <p class="lede">데이터에 정규 모형을 쓰기 전에 데이터가 정규분포처럼 보이는지 확인하자. 실제 분포 중에는 정규분포가 아닌 것이 많다.</p>
      <p><b>데이터를 그래프로 그리기.</b> 정규 모형을 쓰려면 점도표나 히스토그램이 대체로 대칭이고 봉우리가 하나이며 이상값이 없어야 한다.</p>
      <p><b>경험적 법칙 확인하기.</b> 평균에서 표준편차 1, 2, 3배 이내에 있는 값의 개수를 센다. 키 데이터는 ${M.WITHIN.map(w => pc(w, 1)).join(', ')}으로, 68, 95, 99.7에 가깝다.</p>
      <p><b>정규확률그림 보기.</b> 각 값을 데이터가 정확히 정규분포를 따를 때 가질 z점수에 대해 그린다. 정규 데이터는 키 데이터처럼 직선에 가깝게 놓인다. 치우친 데이터는 휘어진다. 통근 시간은 오른쪽에서 위로 휘는데, 오른쪽 꼬리가 길기 때문이다.</p>
      <p>경험적 법칙만으로는 오해할 수 있다. 통근 시간의 ${pc(within(1), 1)}가 평균에서 표준편차 1배 이내에 있어 68%에 가깝다. 그러나 <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)}분으로 불가능한 시간이다. 정규 모형이라면 통근의 약 ${pc(M.normCdf(-2), 1)}가 그보다 짧을 것이다. 평균이 하한 0보다 표준편차 2배 미만만큼 위에 있으면 오른쪽으로 치우쳤다고 의심하자.</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "직선인가, 휘었는가?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `점도표: 학생 한 명당 점 하나이며, 값이 같으면 위로 쌓는다. 모든 값이 그대로 남아 잃는 정보가 없고, 작은 데이터 집합에 가장 알맞다.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `개체 하나: 데이터 집합의 한 행이다. 이 학생의 응답은 각 변수의 값 하나씩이다.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `히스토그램: 시간을 ${M.BIN.w}분 간격의 구간으로 나누어 센 것이다. 막대의 높이가 도수이며, 시간은 연속이므로 막대끼리 붙어 있다. 오른쪽으로 치우쳤고, 빈 구간이 있으며 통근 시간이 매우 긴 학생이 한 명 있다.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b}분`, `${b.n}`]) },
  ogive: { text: "누적상대도수: 각 구간의 오른쪽 끝에서, 그 값보다 작은 학생의 비율이다. 0.5와 만나는 곳이 중앙값이며, 각 높이는 백분위수이다.",
    facts: () => [["중앙값, 0.5에서 읽음", `${M.OGIVE_MED} min`], [`${M.PCT.t}분 미만`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "같은 학생 40명을 이동 방법에 따라 색으로 구분했다. 수직선 위에서는 시간(양적 변수)을, 열로 나누면 이동 수단(범주형 변수)을 보여 준다.",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "도수분포표: 각 범주의 도수와, 그 도수가 전체 40명에서 차지하는 비율이다.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "상대도수 막대그래프: 범주 사이에는 척도가 없으므로 막대가 서로 떨어져 있다.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "원그래프: 각 부채꼴의 각도는 상대도수 × 360°이다. 하나의 전체를 이루는 부분에만 쓴다.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "대체로 대칭: 여성의 키. 왼쪽 절반과 오른쪽 절반이 거의 거울상이어서 평균과 중앙값이 가깝다.", facts: shapeFacts('sym') },
  right: { text: "오른쪽으로 치우침: 학급의 통근 시간. 대부분 짧고, 긴 꼬리가 오른쪽으로 뻗으며 빈 구간과 이상값이 있다. 평균은 꼬리 쪽으로 끌려간다.", facts: shapeFacts('right') },
  left: { text: "왼쪽으로 치우침: 쉬운 퀴즈의 점수. 대부분 높고, 꼬리가 낮은 점수 쪽으로 뻗으며 평균이 중앙값보다 작다.", facts: shapeFacts('left') },
  bi: { text: "쌍봉 분포: 간헐천의 분출 간격. 봉우리가 두 개이며, 서로 다른 두 종류의 개체(짧은 분출과 긴 분출)가 섞여 있다는 신호인 경우가 많다.", facts: shapeFacts('bi') },
  nine: { text: "막대 위의 통근 시간 아홉 개. 빨간 값은 밖으로 나갔다가 돌아오고, 나머지는 그대로 있다.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["움직이는 값", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "평균은 막대가 균형을 이루는 지점이다. 멀리 떨어진 값 하나가 평균을 크게 움직인다. 평균은 저항성이 없다.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "중앙값: 순서대로 놓은 아홉 개 중 가운데 값이다. 가장 큰 값을 움직여도 변하지 않는다. 저항성이 있다.", facts: () => [['median', `${M.NINE_MED} min`], ["아래 / 위의 값", '4 / 4']] },
  values: { text: "아홉 개의 값을 한 줄에 하나씩 놓고, 그 평균(검은 선)을 나타냈다.", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "각 편차 x − x̄. 음수와 양수가 정확히 상쇄되므로, 평균을 내기 전에 편차를 제곱한다(n − 1로 나눔).",
    facts: () => [["편차의 합", '0'], ["제곱합", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "평균 양쪽으로 표준편차 1만큼: 값이 평균에서 떨어진 전형적인 거리이다.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "기록된 그대로의 일일 최고 기온 10개(°C)", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "같은 열흘의 값을 °F로 바꾸는 과정: 먼저 모든 값에 1.8을 곱하고, 그다음 32를 더한다.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["현재 ×", U.k.toFixed(2)], ["현재 +", U.a.toFixed(1)]]; } },
  meanSd: { text: "평균(선)과 양쪽으로 표준편차 1만큼(막대). 곱하면 둘 다 늘어나고, 더하면 평균만 움직이고 표준편차는 그대로이다.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "학급의 통근 시간과 그 상자그림.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')}분: Q3보다 1.5 × IQR 넘게 크다. 따로 표시되며, 수염은 그 앞에서 멈춘다.`, facts: () => [["위쪽 울타리", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "오점요약을 그린 것: 각 구간에 학생의 약 4분의 1이 있다. 오른쪽 수염이 더 길고 중앙값이 Q1 가까이 있으면 오른쪽으로 치우친 것이다.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "울타리: 사분위수에서 1.5 × IQR만큼 떨어진 경계. 위쪽 울타리만 눈금 안에 있고, 아래쪽은 0보다 작다.", facts: () => [["아래쪽 울타리", f(M.FENCE.lo)], ["위쪽 울타리", f(M.FENCE.hi)]] },
  bus: { text: "버스 이용자의 통근 시간: 대체로 대칭이고 이상값이 없다.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "자가용 이용자의 통근 시간: 오른쪽으로 치우쳤고 이상값이 하나 있다.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "두 중앙값을 한 척도에 나타냈다: 중심의 비교이며 단위는 분이다.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `여성 ${H.n}명의 키. 막대의 전체 넓이가 1이 되도록 조정하여 밀도곡선 아래에 놓았다.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `정규 밀도 N(${H.mu}, ${H.sigma}): μ에 대해 대칭이며, 변곡점은 μ ± σ에 있고, 전체 넓이는 1이다.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "평균에서 표준편차 k배 이내의 넓이: 모든 정규분포에서 같다.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["다음 범위 안의 키", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `같은 모형, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "x의 왼쪽 넓이: x보다 키가 작은 여성의 비율이며, x의 백분위수이다.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "키와 기대 z점수: 직선에 가까우므로 정규 모형이 적절하다.", facts: () => [["1, 2, 3 SD 이내", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "통근 시간과 기대 z점수: 점들이 오른쪽에서 위로 휜다. 오른쪽으로 치우쳤으며 정규분포가 아니다.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["가장 짧은 시간", `${F.min} min`]] },
};
