// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>대퇴골 (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>키 (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>합계</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>합계</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>전체</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "2장", title: "이변량 데이터 탐구", sub: "산점도와 최소제곱직선",
    body: `
      <p class="lede">각 개체에서 두 가지를 측정했습니다. 하나가 다른 하나에 대해 알려 줄까요? 얼마나 알려 줄까요?</p>
      <p>법과학자들은 뼈 하나로 사람의 키를 추정합니다. 그림은 성인 ${F.n}명의 대퇴골(넙다리뼈) 길이와 키를 나타냅니다. 키가 큰 사람은 대퇴골이 더 길고, 점들은 직선에 가깝게 놓입니다.</p>
      <p>어떤 직선일까요? 점들 사이로 그은 직선은 각 점을 <b>잔차</b>(빨강)만큼 빗나갑니다. 각 잔차를 제곱하고(빨간 정사각형) 넓이를 모두 더하세요. 시험 직선이 돌면 전체 넓이가 변하고, 이것을 가장 작게 만드는 직선이 <b>최소제곱직선</b>입니다. 여기서는 <i>ŷ</i> = ${A1} + ${B2}<i>x</i>이고 전체 넓이는 ${M.SSE.toFixed(0)} cm²입니다.</p>
      <p>이 단원은 범주형 변수(이원표, 막대그래프, 조건부 백분율)에서 시작해 산점도를 설명하고, <b>상관계수</b> <i>r</i>로 선형 연관성을 측정하며, 최소제곱직선을 구해 점검하고, 눈에 띄는 점 하나나 곡선이 직선에 어떤 영향을 주는지 다룹니다.</p>
    `,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "최소제곱직선",
  },
  {
    kicker: '2.1', title: "두 변수는 관련이 있을까?", sub: "패턴일까, 우연일까?",
    body: `
      <p class="lede">한 변수의 값을 알면 다른 변수의 값에 대해 무언가를 알 수 있을 때, 두 변수는 <b>연관</b>되어 있다고 합니다.</p>
      <p>통계는 변동에 대한 질문에서 시작합니다. 대퇴골이 긴 성인은 키도 큰 경향이 있을까요? 학생이 등교하는 방법은 사는 곳에 따라 다를까요? 각 질문은 같은 개체에서 측정한 두 변수를 짝짓습니다.</p>
      <p>데이터는 언제나 변동하므로, 우연만으로도 어떤 패턴이 나타날 수 있습니다. 그림이 이를 검정합니다. 왼쪽은 실제 짝들이고 <i>r</i> = ${R2}입니다. 오른쪽은 같은 ${F.n}개의 키를 같은 ${F.n}개의 대퇴골 사이에서 무작위로 계속 다시 섞은 것입니다. 섞으면 실제 연결이 끊어지므로, 남는 패턴은 우연입니다.</p>
      <p>아래는 ${M.SHUF.k}번 섞은 각각의 상관계수입니다. 0 주위에 흩어지고, 가장 먼 값은 ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}입니다. 실제 값 ${R2}는 그 모두를 넘어섭니다. 이렇게 강한 패턴을 우연만으로 설명하기는 믿기 어렵습니다.</p>
      <p>이것이 이 과정 전체의 추론을 축소한 것입니다. 우연만으로는 무엇이 나올지 묻고, 데이터가 그와 비슷한지 확인합니다. 뒤의 단원에서 이를 정확하게 다룹니다.</p>
    `,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "실제 짝과 섞은 짝",
  },
  {
    kicker: '2.2', title: "두 범주형 변수", sub: "이원표와 막대그래프",
    body: `
      <p class="lede"><b>이원표</b>는 두 범주형 변수의 각 조합에 속하는 개체 수를 셉니다.</p>
      <p>학생 ${M.TOT}명에게 사는 곳과 평소 등교 방법을 물었습니다.</p>
      ${twoWay}
      <p>가장자리의 합계는 <b>주변</b> 도수로, 각 변수를 따로 본 것입니다. 사는 곳과 상관없이 학생 ${M.TOT}명 중 ${M.COLT[2]}명이 차로 옵니다.</p>
      <p><b>나란히 놓은 막대</b>(왼쪽)는 도수를 그립니다. 읽기는 쉽지만 집단의 크기가 다르면 비교하기 어렵습니다. 교외 학생은 ${M.ROWT[1]}명이지만 농촌 학생은 ${M.ROWT[2]}명뿐이어서, 도수는 오해를 줍니다.</p>
      <p><b>누적 막대</b>(오른쪽)는 이를 해결합니다. 각 집단이 높이 100%인 막대 하나이고, 그 집단 학생들의 비율로 나뉩니다. 농촌 학생은 ${pc(M.COND[2][2])}가 차로 오고, 도시 학생은 ${pc(M.COND[0][2])}가 차로 옵니다. <b>모자이크 그림</b>(2.3)은 각 막대의 너비도 집단의 크기에 맞춥니다.</p>
      <p>어느 변수로 막대를 나눌지는 질문에 따라 고르세요. 지역별 이동 방법을 비교하려면 지역마다 막대를 하나씩 만드세요.</p>
    `,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "도수와 비율",
  },
  {
    kicker: '2.3', title: "결합, 주변, 조건부", sub: "세 가지 상대도수",
    body: `
      <p class="lede">상대도수는 도수를 전체 합계로 나눈 값입니다. 어떤 합계로 나누느냐에 따라 의미가 달라집니다.</p>
      <ul>
        <li><b>결합</b>: 표의 한 칸을 표 전체 합계로 나눈 값. 전체 학생 ${M.TOT}명 중 ${C.n[2][2]}명이 시골에 살고 차로 통학합니다: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>주변</b>: 행 또는 열의 합계를 표 전체 합계로 나눈 값. 전체 학생의 ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])}이(가) 차로 통학합니다.</li>
        <li><b>조건부</b>: 한 칸을 그 칸이 속한 행 또는 열의 합계로 나눈 값. 시골 학생 중 ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])}이(가) 차로 통학합니다. 차로 통학하는 학생 중 ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)}이(가) 시골 학생입니다.</li>
      </ul>
      <p>마지막 두 가지는 서로 다릅니다. ‘시골 학생 중 차로 통학하는 비율’과 ‘차로 통학하는 학생 중 시골 학생의 비율’은 나누는 합계가 다릅니다. <i>~ 중</i> 또는 <i>~가 주어졌을 때</i> 뒤에 나오는 집단이 무엇인지 문장을 읽고 확인하세요. 그 집단의 합계가 분모입니다.</p>
      <p><b>모자이크 그림</b>은 세 가지를 한꺼번에 보여 줍니다. 각 열의 너비는 그 지역의 주변 비율이고, 각 블록의 높이는 지역 안에서의 조건부 비율이며, 따라서 각 블록의 넓이는 결합 비율입니다. 시골의 자동차 블록은 모자이크 전체의 ${pc(M.JOINT[2][2], 1)}입니다.</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "넓이는 결합 비율이다",
  },
  {
    kicker: '2.3', title: "범주형 변수 사이의 연관성", sub: "조건부 분포를 비교하기",
    body: `
      <p class="lede">한 변수의 조건부 분포가 다른 변수의 범주마다 다르면 두 범주형 변수는 연관되어 있습니다.</p>
      <p>지역별, 그리고 전체 학생의 통학 방법에 대한 조건부 분포입니다.</p>
      ${condTable}
      <p>통학 방법이 지역과 관계없다면 모든 행이 ‘전체’ 행과 같고, 분할 막대는 같은 높이에서 나뉠 것입니다. 그렇지 않습니다. 자동차 비율은 도시 ${pc(M.COND[0][2])}에서 교외 ${pc(M.COND[1][2])}, 시골 ${pc(M.COND[2][2])}로 올라가고, 걷기나 자전거는 ${pc(M.COND[0][0])}에서 ${pc(M.COND[2][0])}로 내려갑니다. 학생이 사는 곳과 통학 방법 사이에는 연관성이 있습니다.</p>
      <p>도수가 아니라 <b>백분율</b>을 비교하세요. 교외의 자동차 통학생 ${C.n[1][2]}명이 시골의 ${C.n[2][2]}명보다 많지만, 자동차로 통학하는 비율은 교외 학생이 더 작습니다.</p>
      <p>데이터에서 보이는 연관성이 인과관계의 증거는 아닙니다. 시골에 산다는 사실이 운전의 원인은 아닐 수 있습니다. 표에 없는 변수인 통학 거리가 대부분을 설명할 수도 있습니다. 8장에서는 이런 차이가 우연일 수 있는지 검정합니다(χ² 검정).</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "막대가 같은 비율로 나뉘어 있는가?",
  },
  {
    kicker: '2.4', title: "산점도", sub: "방향, 형태, 강도, 특이점",
    body: `
      <p class="lede"><b>산점도</b>는 같은 개체에서 측정한 두 양적 변수를 개체마다 점 하나로 나타냅니다.</p>
      <p><b>설명변수</b>는 <i>x</i>축에 놓습니다. 설명하거나 예측할 수 있는 변수입니다. <b>반응변수</b>는 <i>y</i>축에 놓습니다. 결과에 해당하는 변수입니다. 여기서는 대퇴골 길이가 키를 설명합니다.</p>
      ${femurTable}
      <p>산점도는 상황에 맞게 네 가지 특징으로 설명합니다.</p>
      <ul>
        <li><b>방향</b>: 양(<i>x</i>가 클수록 <i>y</i>도 큼), 음, 또는 어느 쪽도 아님.</li>
        <li><b>형태</b>: 선형, 곡선형, 또는 군집.</li>
        <li><b>강도</b>: 점들이 그 형태를 얼마나 가깝게 따르는지. 강함, 중간, 약함.</li>
        <li><b>특이점</b>: 이상치, 빈 구간, 군집.</li>
      </ul>
      <p>이 경우 이 성인들의 대퇴골 길이와 키 사이에는 강한 양의 선형 연관성이 있고, 뚜렷한 이상치는 없습니다. 작은 그림들은 다른 유형을 보여 줍니다. 더 약한 음의 연관성, 강한 곡선형, 그리고 연관성 없음입니다.</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "설명할 네 가지 특징",
  },
  {
    kicker: '2.5', title: "상관계수", sub: "선형 연관성의 강도를 숫자로 나타내기",
    body: `
      <p class="lede"><b>상관계수</b> <i>r</i>은 두 양적 변수 사이의 선형 연관성의 방향과 강도를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>각 변수를 표준화하세요. <i>z<sub>x</sub></i>와 <i>z<sub>y</sub></i>는 값이 평균에서 표준편차 몇 개만큼 떨어져 있는지를 나타냅니다. 평균을 지나는 선이 그래프를 네 개의 사분면으로 나눕니다. 오른쪽 위(또는 왼쪽 아래)에 있는 점은 곱 <i>z<sub>x</sub>z<sub>y</sub></i>가 양수이며 빨간 직사각형입니다. 왼쪽 위나 오른쪽 아래의 점은 음수이며 파란색입니다.</p>
      <p>부호가 있는 넓이를 모두 더해 <i>n</i> − 1로 나눕니다. 대퇴골 자료에서는 ${F.n}개의 곱을 더하면 ${M.PROD_SUM.toFixed(3)}이고, ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}입니다. 넓이의 거의 전부가 빨간색입니다. 강한 양의 연관성입니다.</p>
      <p><i>r</i>은 −1과 1 사이의 값입니다. 부호는 방향이고, 크기는 강도입니다. ±1에 가까우면 점들이 직선에 가깝게 놓이고, 0에 가까우면 <i>선형</i> 패턴이 없습니다. 상황에 맞게 해석하세요. <i>r</i> = ${R2}은 대퇴골 길이와 키 사이에 강한 양의 선형 연관성이 있다는 뜻입니다.</p>
      <p>시험에서는 계산기로 <i>r</i>을 구하고, 그 의미를 알아야 합니다.</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "곱을 모두 더하기",
  },
  {
    kicker: '2.5', title: "r이 말해 주지 않는 것", sub: "선형만 나타냄, 이상치에 민감함, 인과관계 아님",
    body: `
      <p class="lede"><i>r</i>은 직선 패턴을 요약한 값입니다. 항상 산점도를 먼저 살펴보세요.</p>
      <ul>
        <li><b>선형만 나타냅니다.</b> 빨간색 그래프는 강한 곡선 관계가 있는데도 <i>r</i> = ${f(K.curved.r)}입니다. <i>r</i>이 0에 가깝다는 것은 <i>선형</i> 연관성이 없다는 뜻이지 연관성이 전혀 없다는 뜻이 아닙니다. 또 <i>r</i>이 크다고 해서 직선이 알맞은 형태라는 증명도 아닙니다.</li>
        <li><b>단위가 없습니다.</b> 어느 변수의 단위를 바꿔도 <i>r</i>은 그대로입니다. 대퇴골을 인치로 나타내도 <i>r</i>은 여전히 ${M.R_IN.toFixed(3)}입니다. <i>x</i>와 <i>y</i>를 바꿔도 달라지지 않습니다.</li>
        <li><b>저항성이 없습니다.</b> 평균처럼 <i>r</i>도 벗어난 점 하나에 크게 달라질 수 있습니다(2.9).</li>
        <li><b>인과관계가 아닙니다.</b> 강한 상관이 있다고 해서 <i>x</i>를 바꾸면 <i>y</i>가 바뀐다는 뜻은 아닙니다. <b>잠재 변수</b>가 둘 다에 영향을 줄 수도 있고(아이스크림 판매량과 익사 사고는 여름 더위에 모두 늘어납니다), 관계의 방향이 반대일 수도 있습니다. 원인은 잘 설계된 실험(3장)만이 보여 줍니다.</li>
      </ul>
      <p>작은 그림 네 개: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "강한 관계인데 r이 0에 가까운 경우",
  },
  {
    kicker: '2.6', title: "선형 회귀 모형", sub: "x로 y를 예측하는 직선",
    body: `
      <p class="lede"><b>회귀직선</b>은 반응변수 <i>y</i>가 설명변수 <i>x</i>에 따라 어떻게 변하는지를 모형으로 나타내고, 주어진 <i>x</i>에 대한 <i>y</i>를 예측합니다.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i>(y-hat)은 관측값이 아니라 <b>예측</b>값입니다. 모자 기호를 꼭 쓰세요. <i>b</i>는 기울기이고 <i>a</i>는 <i>y</i>절편입니다. 모형은 상황에 맞게 쓰세요. 예측 키 = ${A1} + ${B2}(대퇴골 길이).</p>
      <p><b>예측하기.</b> 대퇴골 길이가 ${M.PRED.x.toFixed(1)} cm이면 <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm입니다. 이는 그 대퇴골 길이를 가진 성인들에 대해 모형이 주는 평균 키이며, 개인별로는 더 크거나 작을 수 있습니다.</p>
      <p><b>외삽</b>은 데이터에 있는 <i>x</i>의 범위, 여기서는 ${M.XR[0].toFixed(1)}에서 ${M.XR[1].toFixed(1)} cm 밖의 값을 예측하는 것입니다. 그 범위 밖에서는 직선을 뒷받침하는 근거가 없고 형태가 달라질 수 있습니다. 어린이의 대퇴골 ${M.PRED.far.toFixed(0)} cm에 대해 <i>ŷ</i> = ${FAR.toFixed(1)} cm이지만, 이는 성인만으로 만든 모형에서 나온 값입니다. 그림에서는 점이 데이터의 범위를 벗어나면 회색으로 바뀝니다.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "직선까지 올라가서 ŷ로 건너가기",
  },
  {
    kicker: '2.7', title: "잔차", sub: "직선이 설명하지 못하는 부분과 잔차그림",
    body: `
      <p class="lede"><b>잔차</b>는 관측값에서 예측값을 뺀 값입니다. 점이 직선보다 얼마나 위 또는 아래에 있는지를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>대퇴골 길이가 ${RX.toFixed(1)} cm인 성인의 키는 ${RY.toFixed(1)} cm입니다. 직선의 예측값은 ${RYH.toFixed(1)} cm이므로 잔차는 ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm이고, 예측보다 ${f(RY - RYH, 1)} cm 더 큽니다. 잔차가 음수이면 직선이 과대 추정한 것입니다. 최소제곱직선에서는 잔차의 합이 0입니다.</p>
      <p><b>잔차그림</b>은 각 잔차를 <i>x</i>(또는 <i>ŷ</i>)에 대해 나타낸 그래프입니다. 그림에서는 각 잔차가 산점도에서 아래 그래프로 내려옵니다. 직선이 0에 눕혀진 모양입니다.</p>
      <ul>
        <li><b>패턴 없음</b>, 0 주위에 고르게 흩어짐: 선형 모형이 적절합니다. 대퇴골 자료가 그렇습니다.</li>
        <li>잔차에 <b>곡선</b>이 나타남: 관계가 선형이 아니며, 다른 형태가 더 잘 맞을 것입니다(2.9).</li>
        <li><b>부채꼴</b>, <i>x</i>가 커질수록 퍼짐이 커짐: <i>x</i>가 클수록 예측이 덜 정밀합니다.</li>
      </ul>
      <p>잔차그림은 직선의 추세가 제거되어 있어서 산점도보다 남은 패턴을 더 분명하게 보여 줍니다.</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "눕혀 놓은 직선",
  },
  {
    kicker: '2.8', title: "최소제곱 회귀", sub: "잔차 제곱의 합을 가장 작게 만드는 직선",
    body: `
      <p class="lede"><b>최소제곱 회귀직선</b>은 잔차 제곱의 합을 가능한 한 작게 만드는 직선입니다.</p>
      <p>오른쪽 그래프는 각 기울기(평균점을 지나는 직선)에 대한 잔차 제곱합을 나타냅니다. 포물선 모양이며 <i>b</i> = ${B2}에서 가장 낮습니다. 다른 기울기는 모두 합이 더 큽니다.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>따라서 직선은 항상 (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)})을 지나고, 기울기의 부호는 <i>r</i>의 부호와 같습니다. <i>x</i>가 표준편차 1만큼 증가하면 <i>y</i>는 표준편차 <i>r</i>만큼 증가한다고 예측하며, 이는 1보다 작습니다. 이것이 ‘평균으로의 회귀’입니다.</p>
      <p><b>해석하기.</b> 기울기: 대퇴골 길이가 1 cm 길어질 때마다 예측 키는 약 ${B2} cm 증가합니다. 절편: 대퇴골 길이가 0 cm인 성인의 예측 키는 ${A1} cm이지만, 이는 외삽이며 여기서는 의미가 없습니다. 절편이 그런 경우는 흔합니다.</p>
      <p><i>x</i>를 <i>y</i>에 회귀하면 다른 직선이 나옵니다. 반응변수는 설명변수로부터 예측하고, 그 반대로 하지 마세요.</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "최소제곱 기울기에서 가장 작다",
  },
  {
    kicker: '2.8', title: "r²와 s", sub: "직선이 얼마나 잘 맞는지, 보통 얼마나 빗나가는지",
    body: `
      <p class="lede">두 수가 직선의 예측이 얼마나 좋은지 알려 줍니다. <b>결정계수</b> <i>r</i><sup>2</sup>와 <b>잔차의 표준편차</b> <i>s</i>입니다.</p>
      <p>통계 소프트웨어는 직선을 이렇게 출력합니다.</p>
      <table class="data"><tr><th>Predictor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constant</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Constant 옆의 값이 <i>a</i>, 설명변수 옆의 값이 <i>b</i>입니다. <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Coef는 9장에서 다룹니다.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: 직선이 없을 때 키의 <i>ȳ</i>로부터의 편차 제곱합은 ${M.SST.toFixed(0)} cm²이고, 직선 주위에서는 ${M.SSE.toFixed(0)}입니다. 직선이 이 중 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)}만큼을 제거합니다. 상황에 맞게 말하면, 키의 변동 중 약 ${pc(L.r2, 1)}가 넓다리뼈 길이를 이용한 선형 모형으로 설명됩니다.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm이며, 잔차로부터 구합니다(<i>n</i> − 2로 나눕니다).</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>상황에 맞게 말하면, 실제 키는 직선이 예측한 키와 보통 약 ${L.s.toFixed(1)} cm 차이가 납니다. 파란 띠는 <i>ŷ</i> ± <i>s</i>입니다.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "보통 직선에서 s 이내에 있다",
  },
  {
    kicker: '2.9', title: "이상치, 레버리지, 영향력", sub: "점 하나가 직선에 미치는 영향",
    body: `
      <p class="lede">특이한 점 하나가 회귀를 크게 바꾸기도 하고, 거의 바꾸지 않기도 합니다. 그 점의 위치가 이를 결정합니다.</p>
      <ul>
        <li>회귀에서 <b>이상값</b>은 잔차가 큰 점, 즉 직선에서 멀리 위나 아래에 있는 점입니다.</li>
        <li><b>높은 레버리지</b> 점은 <i>x</i>값이 <i>x̄</i>에서 멀리 떨어진 점입니다. 직선을 기울일 힘이 있습니다.</li>
        <li><b>영향력 있는</b> 점은 제거하면 기울기, 절편 또는 상관계수가 뚜렷이 달라지는 점입니다. 레버리지가 높은 점이 흔히 그렇습니다.</li>
      </ul>
      <p>빨간 점을 ${F.n}명의 성인 자료에 더하고 움직입니다. 회색 직선은 이 점이 없을 때의 직선입니다.</p>
      <table class="data"><tr><th>15번째 점</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>없음</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>오른쪽 멀리 직선 위에 있으면 레버리지는 높지만 기울기에는 영향력이 없고, 오히려 <i>r</i>을 높입니다. 오른쪽 멀리 직선 아래에 있으면 기울기를 ${L.b.toFixed(2)}에서 ${XF[1].b.toFixed(2)}으로 끌어내려 영향력이 있습니다. <i>x̄</i> 근처에서 위로 높이 떨어져 있으면 <i>r</i>을 ${XF[2].r.toFixed(3)}로 낮추는 이상값이지만 기울기는 거의 움직이지 않습니다.</p>
      <p>특이한 점을 그냥 삭제하지 마세요. 오류가 아닌지 확인하고, 실제 값이라면 그 점을 포함한 결과와 제외한 결과를 모두 제시하세요.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "옮겨진 점 하나",
  },
  {
    kicker: '2.9', title: "직선으로 변환하기", sub: "로그는 지수적 증가를 직선으로 만든다",
    body: `
      <p class="lede">산점도가 곡선을 그릴 때는 변수를 변환하여 선형으로 만들 수 있습니다. 그러면 최소제곱직선으로 모형화할 수 있습니다.</p>
      <p>세균 배양액의 개수를 ${M.BACT.t.length - 1}시간 동안 매시간 세었습니다. 개수는 위로 휘어 오릅니다. 매시간 개수에 더해지는 것이 아니라 곱해지기 때문입니다. <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}인데도 직선은 잘 맞지 않으며, 잔차도는 뚜렷한 곡선입니다.</p>
      <p>개수에 로그를 취합니다. 지수적 증가가 선형이 됩니다. 그림이 둘 사이를 오갑니다. <i>t</i>에 대해 log<sub>10</sub>(개수)는 곧은 직선이며 <i>r</i> = ${LG.r.toFixed(3)}이고, 잔차에는 어떤 패턴도 없습니다.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>예측</b>하려면 변환을 되돌려야 합니다. <i>t</i> = ${M.LOGT.at}시간일 때 log<sub>10</sub>(개수) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}이므로 개수 ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}입니다. 기울기는 예측 개수가 매시간 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)}배가 된다는 뜻입니다.</p>
      <p>다른 곡선에는 다른 변환이 필요합니다. log <i>y</i>를 log <i>x</i>에 대해 그리면 <b>거듭제곱</b> 모형 <i>y</i> = <i>ax<sup>b</sup></i>가 직선이 됩니다. 제곱근이나 역수가 다른 곡선을 직선으로 만들 수도 있습니다. 잔차도에 패턴이 없는 변환을 고르세요.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "곡선에서 직선으로",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `성인 ${F.n}명: x축은 설명변수인 넓다리뼈 길이, y축은 반응변수인 키입니다. 강한 양의 선형 패턴입니다.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "평균점 (x̄, ȳ)를 지나며 회전하는 임의의 직선입니다. 이 점을 지나는 모든 직선은 잔차의 합이 0이 되며, 최소제곱법은 그중에서 잔차 제곱합이 가장 작은 직선을 고릅니다.", facts: s => [["현재 기울기", f(slope(s), 3)], ["최소제곱 기울기", L.b.toFixed(3)]] },
  squares: { text: "각 빨간 정사각형은 한 변이 잔차이므로 넓이가 잔차의 제곱입니다. 최소제곱법은 넓이의 합을 가장 작게 만듭니다. 제곱하면 직선 위의 점과 아래의 점을 똑같이 다루고, 크게 빗나간 점에 가장 큰 벌점을 줍니다.", facts: s => [["현재 전체 넓이", `${M.sse(slope(s)).toFixed(1)} cm²`], ["가능한 최솟값", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "(x̄, ȳ)를 지나는 직선의 기울기마다 구한 잔차 제곱합입니다. 포물선이며, 가장 낮은 점이 최소제곱 기울기 b = r·s_y/s_x입니다.", facts: s => [["현재 기울기", f(slope(s), 3)], ["현재 합", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `b = ${L.b.toFixed(3)}일 때 ${M.SSE.toFixed(1)} cm²`]] },
  real: { text: "실제 자료의 쌍: 각 성인의 넓다리뼈 길이와 그 사람의 키입니다.", facts: () => [['r', R3]] },
  shuffled: { text: "같은 키를 무작위 순서로 넓다리뼈에 짝지었습니다. 실제 관계가 모두 깨졌으므로 남는 패턴은 우연일 뿐입니다.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["이 섞기의 r", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "섞을 때마다 구한 상관계수를 점 하나씩 찍었습니다. 우연만으로는 0 주변에 흩어진 값이 나오며, 빨간색 실제 r은 그 모두의 바깥에 놓입니다.", facts: () => [['shuffles', `${M.SHUF.k}`], ["우연히 나온 최대 |r|", M.SHUF_MAX.toFixed(2)], ["실제 r", R3]] },
  sideby: { text: "각 지역의 학생 수를 통학 방법별로 막대 하나씩 나타냈습니다. 집단의 크기가 다르면 집단 사이의 막대를 비교하기 어렵습니다.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "각 지역을 100%로 하여 도보·자전거(회색), 버스(파랑), 자동차(빨강)를 이용하는 학생의 비율로 나눴으며, 마지막 막대는 전체 학생입니다. 나뉜 높이가 서로 다르면 연관성이 있습니다.", facts: () => [...C.rows.map((r, i) => [`${r}, 자동차`, pc(M.COND[i][2])]), ["전체, 자동차 이용", pc(M.MARG[2])]] },
  mosaic: { text: "각 열의 너비는 그 지역이 전체 학생에서 차지하는 비율이고, 각 블록의 높이는 그 지역 안에서의 조건부 비율입니다. 따라서 각 블록의 넓이는 전체 300명에 대한 결합 비율입니다.", facts: () => [["농촌(너비)", pc(M.ROWT[2] / M.TOT, 1)], ["농촌 중 자동차 이용(높이)", pc(M.COND[2][2], 1)], ["농촌이면서 자동차 이용(넓이)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "넓다리뼈 길이(설명변수)와 키(반응변수): 뚜렷한 이상값이 없는 강한 양의 선형 연관성입니다.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "강한 양의 선형: 점들이 오르는 직선에 가깝게 놓입니다.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "보통 정도의 음의 선형: 점들이 왼쪽에서 오른쪽으로 내려가며 흩어짐이 많습니다.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "강한 곡선 관계인데 r은 0에 가깝습니다. r은 선형 연관성만 측정하므로 항상 그래프를 살펴보세요.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "연관성 없음: x를 알아도 y에 대해 알 수 있는 것이 없습니다.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "각 성인을 z점수로 나타냈습니다. 가로는 (x − x̄)/s_x, 세로는 (y − ȳ)/s_y입니다. 이제 축은 평균을 나타냅니다.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "각 점마다 (0, 0)에서 (z_x, z_y)까지의 직사각형입니다. 넓이는 곱 z_x·z_y이며, 양수이면 빨강(오른쪽 위, 왼쪽 아래), 음수이면 파랑입니다.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["더한 곱", `${n}`], ["그 합", f(M.partSum(n), 3)], ["14명 전체", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "지금까지 더한 곱을 n − 1로 나눈 값입니다. 모두 더하면 막대가 r에 이릅니다.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["지금까지", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "성인 14명을 더 넓은 판에 나타냈습니다. 자료가 어디서 끝나는지 볼 수 있는 여유가 있습니다.", facts: () => [["대퇴골 범위", `${M.XR[0].toFixed(1)}에서 ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "최소제곱직선입니다. 자료의 x 범위에서는 실선, 그 밖에서는 점선이며 거기서의 예측은 외삽입니다.", facts: lineFacts },
  band: { text: "직선에 잔차의 표준편차 s를 더하고 뺀 선입니다. 전형적인 예측은 약 s만큼 빗나갑니다.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "x에서 직선까지 올라간 뒤 옆으로 가서 예측 키 ŷ를 읽습니다. x가 자료 범위 밖이면 회색이며, 그 예측은 외삽입니다.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "자료 범위 안" : 'extrapolation']]; } },
  rpoints: { text: "자료와 최소제곱직선입니다. 각 점의 잔차는 직선까지의 수직 거리 y − ŷ입니다.", facts: lineFacts },
  rods: { text: "각 잔차를 ŷ에서 y까지 위나 아래로 뻗은 빨간 막대로 나타냈습니다. 직선 위의 막대와 아래의 막대가 균형을 이루어 잔차의 합은 0입니다.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["잔차의 합", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "x에 대한 각 잔차입니다. 0 주위에 고르고 패턴 없이 흩어져 있으면 이 자료에는 선형 모형이 알맞습니다.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14명의 성인, 변화 없음.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "비교를 위해 성인 14명만으로 구한 최소제곱직선입니다.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "새 점이 움직일 때마다 다시 구한, 15개 점 전체의 최소제곱직선입니다. 회색 직선에서 얼마나 움직이는가가 그 점의 영향력을 나타냅니다.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "추가된 점 하나입니다. 오른쪽 멀리에서는 레버리지가 높고, 그곳에서 직선 아래이면 영향력이 있으며, x̄ 근처에서 높이 있으면 기울기를 거의 끌지 못하는 이상값입니다.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["포함했을 때의 b", w.b.toFixed(3)], ["제외했을 때의 b", L.b.toFixed(3)]]; } },
  bact: { text: "매시간의 개수입니다. 매시간 일정한 배수로 늘어나므로 곡선이 위로 휘어집니다. 그 로그는 한 직선 위에 놓입니다.", facts: () => [['hours', `0에서 ${M.BACT.t.length - 1}`], ["처음 개수", `${M.BACT.y[0]}`], ["마지막 개수", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "지금 그려진 것에 맞춘 최소제곱직선입니다. 개수, 그 로그, 또는 그림이 둘 사이를 오가는 동안의 중간 상태입니다.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["현재 r", w.r.toFixed(3)], ["r, 개수", M.FIT_RAW.r.toFixed(3)], ["r, 로그 개수", LG.r.toFixed(3)]]; } },
  bactres: { text: "그 직선의 잔차입니다. 개수에서는 U자 곡선이 나타나 직선이 알맞지 않은 형태임을 보여 주고, 로그에서는 패턴이 없습니다.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
