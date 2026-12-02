// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>합계</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>합계</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "8장", title: "카이제곱 검정", sub: "관측도수와 기대도수 비교",
    body: `
      <p class="lede">카이제곱 검정은 범주별 도수가 가설이 예측하는 값에서 너무 멀어서 우연만으로는 설명하기 어려운지를 묻습니다.</p>
      <p>한 사탕 회사는 자사의 봉지가 ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}이라고 말합니다. ${G.n}개짜리 봉지 하나를 세어 봅니다(검은 막대). 이 주장이 맞다면 파란 사탕은 약 ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])}개여야 하고, 다른 색도 마찬가지입니다(파란 유령 막대).</p>
      <p>정확히 일치하는 봉지는 없습니다. 빨간 막대는 관측도수 − 기대도수인 차이입니다. 각 차이를 제곱해 기대도수로 나누고, 그 조각들을 쌓으면 하나의 수, 즉 <b>카이제곱 통계량</b> χ² = ${f2(M.CHI)}이 됩니다.</p>
      <p>χ²가 작으면 도수가 주장에 가깝고, 크면 그렇지 않습니다. 이 단원은 얼마나 커야 너무 큰 것인지를 다룹니다. 주장된 분포에 대한 한 변수의 검정(<b>적합도</b>)과 이원표의 검정(<b>동질성</b>과 <b>독립성</b>)을 배웁니다.</p>
    `,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "주장과 비교한 사탕 한 봉지",
  },
  {
    kicker: '8.1', title: "내 결과는 예상 밖일까?", sub: "우연만으로 나올 수 있는 결과",
    body: `
      <p class="lede">무작위 표본은 달라집니다. 결과를 판단하려면, 주장이 참일 때 우연만으로 나오는 결과와 비교합니다.</p>
      <p>이 그림은 주장된 구성 그대로에서 ${G.n}개짜리 봉지 ${M.SIM.n}개를 무작위로 채웁니다. 모의 봉지(왼쪽)는 저마다 기대도수에서 조금씩 벗어나고, 그 χ²는 점그림에 점 하나로 찍힙니다.</p>
      <p>주장이 참이어도 χ²는 0이 되지 않으며, 보통 몇 정도입니다. 이 ${M.SIM.n}개의 값은 평균이 ${f2(M.SIM_MEAN)}입니다. ${M.SIM.n}개 중 ${M.SIM_BEYOND}개(빨간색)만 실제 봉지의 ${f2(M.CHI)} 이상이며, 비율은 ${f3(simP)}입니다.</p>
      <p>이것이 모든 검정의 논리입니다. <b>주장이 참이라면, 이 정도로 극단적인 결과가 적어도 얼마나 자주 나올까?</b> 드물다면 그 결과는 주장에 반하는 <b>통계적으로 유의한</b> 증거입니다. 자주 나온다면 주장을 의심할 근거가 없다는 뜻이며, 주장이 참이라는 증명은 아닙니다.</p>
      <p>회색 곡선은 점들이 쌓여 가며 가까워지는 χ² 분포입니다. 이 곡선을 쓰면 모의실험 없이 확률을 구할 수 있습니다(8.3).</p>
    `,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "주장이 참일 때 뽑은 봉지들의 χ²",
  },
  {
    kicker: '8.2', title: "적합도 검정 설정하기", sub: "가설, 기대도수, 조건",
    body: `
      <p class="lede"><b>카이제곱 적합도 검정</b>은 하나의 범주형 변수의 분포가 주장된 분포와 일치하는지 검정합니다.</p>
      <p><b>가설</b>은 표본 도수가 아니라 모집단의 비율에 관한 것입니다.</p>
      <p>H<sub>0</sub>: <i>p</i><sub>파랑</sub> = ${G.claim[0]}, <i>p</i><sub>주황</sub> = ${G.claim[1]}, … , <i>p</i><sub>갈색</sub> = ${G.claim[5]} (주장된 분포가 옳다).<br>H<sub>a</sub>: 적어도 한 비율이 주장과 다르다.</p>
      <p>H<sub>a</sub>는 “모두 다르다”가 아니며, 방향도 정하지 않습니다.</p>
      <p><b>기대도수</b>는 H<sub>0</sub>으로 구한 <i>n</i> × <i>p</i><sub><i>i</i></sub>입니다.</p>
      <table class="data"><tr><th>색</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th>주장된 <i>p</i></th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>기대도수</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>합은 <i>n</i> = ${G.n}이며, 정수일 필요는 없습니다. 반올림하지 마세요.</p>
      <p><b>조건.</b> <b>무작위:</b> 무작위 표본(또는 무작위 배정 실험)이어야 합니다. <b>10%:</b> 비복원추출이면 <i>n</i> ≤ 모집단의 10%여야 합니다(사탕 ${G.n}개는 이 회사 전체 사탕의 10%보다 훨씬 적습니다). <b>충분히 큰 도수:</b> 모든 <i>기대</i>도수가 5 이상이어야 하며, 여기서 가장 작은 값은 ${e1(Math.min(...M.EXP))}입니다. 관측도수가 아니라 기대도수를 확인하세요.</p>
    `,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "주장이 예측하는 것",
  },
  {
    kicker: '8.3', title: "카이제곱 통계량", sub: "제곱한 차이를 기대도수로 나눈 값",
    body: `
      <p class="lede">χ² 통계량은 모든 범주에 대해, 관측도수와 기대도수의 차이를 제곱해 기대도수로 나눈 값을 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>색</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>합계</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>차이의 합은 항상 0이므로 그대로 더할 수 없습니다. 제곱하면 모든 차이가 반영됩니다. E로 나누면 기대도수가 작을 때 같은 차이가 더 크게 반영됩니다. 기대 20에서 10이 모자란 것은 기대 200에서 10이 모자란 것보다 중요합니다.</p>
      <p><b>자유도</b>는 범주 수에서 1을 뺀 값입니다. df = ${M.K} − 1 = ${M.DF}. 다섯 개의 도수를 알면 여섯 번째는 전체 합계로 정해집니다.</p>
      <p><b>가장 큰 기여</b>는 데이터와 주장이 가장 크게 어긋나는 곳을 알려 줍니다. ${f2(M.CHI)} 중 ${big}, ${f2(M.CON[M.BIG])}에서 관측 ${M.OBS[M.BIG]}, 기대 ${e1(M.EXP[M.BIG])}로, 주장보다 ${big} 사탕이 적습니다.</p>
    `,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "χ²의 구성 요소",
  },
  {
    kicker: '8.3', title: "p-값과 결론", sub: "꼬리 쪽으로 얼마나 먼가",
    body: `
      <p class="lede">p값은 검정의 df를 가진 χ² 곡선에서 관측된 χ² 이상 구간의 넓이입니다. 큰 값이 H<sub>0</sub>에 반하는 증거이므로 이 검정은 항상 오른쪽 꼬리를 봅니다.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>8.1의 모의실험에서는 ${f3(simP)}이 나왔으며, 거의 같은 답입니다.</p>
      <p><b>해석.</b> 회사가 주장한 분포가 옳다고 가정하면, 사탕 ${G.n}개의 무작위 표본에서 우연만으로 χ²가 ${f2(M.CHI)} 이상 나올 확률은 ${f3(M.P)}입니다.</p>
      <p><b>결론.</b> <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}이므로 H<sub>0</sub>을 기각합니다. 이 회사 사탕의 색 분포가 주장과 다르다는 설득력 있는 증거가 있습니다.</p>
      <p>기술 도구 대신 표를 쓰면, df = ${M.DF}이고 꼬리 확률이 ${G.alpha}일 때 임계값은 χ²* = ${f2(M.CRIT)}입니다(파란색). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}이므로 <i>p</i> &lt; ${G.alpha}입니다.</p>
      <p><i>p</i>가 α보다 컸다면 결론은 “분포가 다르다는 설득력 있는 증거가 없다”입니다. “주장이 옳다”나 “H<sub>0</sub>을 채택한다”라고는 하지 마세요. 또 χ² 검정은 분포가 어느 방향으로 어긋났는지는 알려 주지 못합니다. 그럴 때는 가장 큰 기여를 살펴보세요.</p>
    `,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "χ² 오른쪽의 꼬리",
  },
  {
    kicker: '8.3', title: "카이제곱 분포", sub: "df마다 하나씩 있는 분포족",
    body: `
      <p class="lede">χ² 분포는 자유도마다 하나씩 있는 밀도 곡선의 집합입니다.</p>
      <p>χ²는 제곱의 합이므로 0 이상의 값만 가집니다. 모든 곡선은 <b>오른쪽으로 치우쳐</b> 있습니다. <b>평균은 df</b>이고, df ≥ 2이면 최댓값은 df − 2에 있습니다.</p>
      <p>df가 커지면 곡선은 오른쪽으로 이동하고, 퍼지며, 치우침이 줄어듭니다(빨간 곡선은 df = ${M.FAM.lo}에서 ${M.FAM.hi}까지 바뀝니다). 범주가 많을수록 합에 더해지는 조각이 많아지므로, H<sub>0</sub>이 참이어도 더 큰 χ²가 예상됩니다.</p>
      <p>그래서 같은 χ²가 어떤 df에서는 강한 증거이고 다른 df에서는 증거가 되지 못할 수 있습니다. 오른쪽 임계값은 다음과 같습니다.</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>꼬리 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>꼬리 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>간단한 점검: df 근처의 χ²는 평범합니다. 사탕의 ${f2(M.CHI)}는 df ${M.DF}의 두 배보다 큽니다.</p>
      <p>χ² 분포는 통계량의 실제 표본분포에 대한 근사일 뿐입니다. 모든 기대도수가 5 이상이면 근사가 좋으며, 그래서 이 조건이 중요합니다.</p>
    `,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "오른쪽으로 치우치며 중심은 df",
  },
  {
    kicker: '8.4', title: "이원표의 기대도수", sub: "주변 합계로부터",
    body: `
      <p class="lede">이원표에서 각 기대도수는 행 합계와 열 합계를 곱해 표 전체 합계로 나눈 값입니다.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>성인 ${M.NT}명을 무작위로 뽑아 연령대와 주된 뉴스 출처로 분류했습니다. 관측도수와 괄호 안의 기대도수는 다음과 같습니다.</p>
      ${twoWay()}
      <p><b>원리.</b> 전체적으로 성인 ${M.NT}명 중 ${M.COLT[w1]}명(${pct(M.COLT[w1] / M.NT)})이 뉴스를 ${T.cols[w1]}에서 얻습니다. 연령대가 영향을 주지 않는다면, ${T.rows[w0]}인 성인 ${M.ROWT[w0]}명도 같은 비율일 것입니다. ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>기대도수의 주변 합은 관측도수와 같습니다. 그림은 칸을 하나씩 계산합니다. 빨간 뚜껑이 기대도수이고, 파란 타일 두 개가 그 값을 만드는 두 합계입니다.</p>
      <p>소수점 이하를 유지하세요. 기대도수는 여러 표본에 대한 평균이지, 실제로 관측될 수 있는 도수가 아닙니다.</p>
    `,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "각 칸은 행과 열에서 구한다",
  },
  {
    kicker: '8.5', title: "동질성일까, 독립성일까?", sub: "연구 설계가 결정한다",
    body: `      <p class="lede">같은 이원분류표라도 두 가지 설계에서 나올 수 있고, 어떤 검정을 쓸지는 설계가 정합니다.</p>
      <p><b>동질성</b>(왼쪽): 여러 모집단(또는 실험의 여러 집단)에서 <i>각각 따로</i> 무작위 표본을 뽑고, 범주형 변수 하나를 기록합니다. 여기서는 연령대별로 표본을 뽑아 각 사람에게 뉴스 이용 경로를 물었습니다. 행의 합계는 설계에서 정해집니다.</p>
      <p>H<sub>0</sub>: 세 연령대 모두에서 뉴스 이용 경로의 분포가 같다. H<sub>a</sub>: 뉴스 이용 경로의 분포가 세 연령대에서 같지 않다.</p>
      <p><b>독립성</b>(오른쪽): 하나의 모집단에서 <i>하나의</i> 무작위 표본을 뽑고, 각 개인에 대해 범주형 변수 두 개를 기록합니다. 표 전체의 합계만 정해져 있고, 각 연령대에 몇 명이 속하는지는 우연에 달려 있습니다.</p>
      <p>H<sub>0</sub>: 성인에서 연령대와 뉴스 이용 경로 사이에 연관성이 없다(서로 독립이다). H<sub>a</sub>: 연관성이 있다(독립이 아니다).</p>
      <table class="data"><tr><th></th><th>동질성</th><th>독립성</th></tr>
        <tr><td>표본</td><td>모집단 또는 집단마다 하나</td><td>하나</td></tr><tr><td>변수</td><td>하나</td><td>둘</td></tr>
        <tr><td>질문</td><td>각각 분포가 같은가?</td><td>연관성이 있는가?</td></tr></table>
      <p>계산 과정은 같습니다. 기대도수, χ², df, p-값을 구합니다. 두 경우 모두 <b>조건</b>은 무작위 표본(또는 무작위 배정), 각 표본이 모집단의 10% 이하, 모든 기대도수가 5 이상입니다.</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "표본 세 개, 또는 하나",
  },
  {
    kicker: '8.6', title: "이원표 검정 수행하기", sub: "χ²과 df = (r − 1)(c − 1)",
    body: `      <p class="lede">이원분류표에서 χ²는 모든 칸의 (O − E)²/E를 더한 값이고, df = (행 수 − 1)(열 수 − 1)입니다.</p>
      <p>뉴스 이용 경로 표본은 변수가 두 개인 하나의 표본이므로, α = ${T.alpha}에서 독립성 검정을 합니다.</p>
      <p>H<sub>0</sub>: 성인에서 연령대와 주된 뉴스 이용 경로는 독립이다. H<sub>a</sub>: 둘은 연관되어 있다.</p>
      <p><b>조건.</b> 무작위 표본이고, ${M.NT}은(는) 전체 성인의 10% 미만이며, 가장 작은 기대도수는 ${M.MIN_TE.toFixed(1)}로 5 이상입니다.</p>
      <p>각 칸의 기여값(빨간 기둥):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>(<i>r</i> − 1)(<i>c</i> − 1)인 이유: 주변합이 고정되어 있으면 표의 2 × 2 모서리를 채우는 순간 나머지 칸은 합계로부터 모두 정해집니다.</p>
      <p>기여값이 가장 큰 칸: ${bigT}(${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: 관측 ${M.TO[M.BIG_T[0]][M.BIG_T[1]]}, 기대 ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)}), 그리고 ${T.rows[sec[0]]}, ${T.cols[sec[1]]}(${f2(M.TC[sec[0]][sec[1]])}: 관측 ${M.TO[sec[0]][sec[1]]}, 기대 ${M.TE[sec[0]][sec[1]].toFixed(1)}). 젊은 성인은 온라인 쪽으로 기울고 인쇄 매체와는 멀어집니다.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "아홉 개의 기여분",
  },
  {
    kicker: '8.6', title: "상황에 맞춘 결론", sub: "원인이 아니라 연관성의 증거",
    body: `
      <p class="lede">p값은 df = (<i>r</i> − 1)(<i>c</i> − 1)인 곡선에서 χ² 바깥쪽의 넓이이며, 결론은 모집단에 대해 상황에 맞게 씁니다.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>결론.</b> <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}이므로 H<sub>0</sub>을 기각합니다. 성인의 연령대와 주된 뉴스 출처 사이에 연관성이 있다는 확실한 증거가 있습니다.</p>
      <p>임곗값으로 판단하면: df = ${M.DF_T}일 때 χ²* = ${f2(M.CRIT_T)}이고, ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}입니다.</p>
      <p><b>인과가 아닙니다.</b> 이것은 관찰 연구입니다. 검정은 연관성을 찾아낼 뿐, 나이가 뉴스 출처 선택의 원인이라는 것은 말해 주지 않습니다. 처리 집단들 사이의 동질성을 검정하는 무작위 실험만이 인과를 보여 줄 수 있습니다.</p>
      <p>같은 도수가 세 개의 독립된 표본에서 나왔다면 결론은 이렇게 씁니다: 뉴스 출처의 분포가 세 연령대 사이에 다르다는 확실한 증거가 있습니다.</p>
      <p><b>흔한 실수.</b> 표본에 대해 가설 쓰기, 도수 대신 백분율 사용하기, 기대도수가 아닌 관측도수 확인하기, df = <i>rc</i> − 1로 계산하기, <i>p</i>가 크다고 H<sub>0</sub>이 참이라고 결론짓기.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4와 꼬리",
  },
  {
    kicker: '8.7', title: "풀이 방법 선택하기", sub: "비율의 z, 또는 χ²",
    body: `      <p class="lede">범주형 데이터에서는 표본이 몇 개인지, 변수가 몇 개인지, 범주가 몇 개인지에 따라 방법이 정해집니다.</p>
      <table class="data"><tr><th>데이터</th><th>절차</th></tr>
        <tr><td>표본 하나, 두 범주 변수, <i>p</i>에 대한 주장</td><td><i>p</i>에 대한 단일 표본 <i>z</i> 검정(또는 구간)</td></tr>
        <tr><td>표본 또는 집단 둘, 두 범주 변수</td><td><i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>에 대한 두 표본 <i>z</i></td></tr>
        <tr><td>표본 하나, 범주가 여러 개인 변수 하나, 주장과 비교</td><td>χ² 적합도 검정, df = <i>k</i> − 1</td></tr>
        <tr><td>표본 또는 집단 여러 개, 변수 하나</td><td>χ² 동질성 검정, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>표본 하나, 변수 둘</td><td>χ² 독립성 검정, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>z 절차는 추정을 합니다. 신뢰구간을 주고 단측 H<sub>a</sub>(“더 크다”)도 쓸 수 있습니다. χ² 검정은 검정만 하며, H<sub>a</sub>에는 방향이 없습니다.</p>
      <p>집단이 둘이고 범주가 둘이면, 양측 H<sub>a</sub>를 쓴 두 표본 <i>z</i> 검정과 χ² 동질성 검정의 p-값은 같습니다(χ² = <i>z</i><sup>2</sup>).</p>
      <p>먼저 설계를 읽으세요. 표본을 어떻게 뽑았고, 각 개인에 대해 무엇을 기록했나요? 그림은 각 설계가 데이터에 남기는 모양을 보여 주고, 문제마다 하나를 고르게 합니다.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "어떤 검정일까?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `사탕을 하나하나 센 봉지입니다. 이것이 관측도수이며, 합은 ${G.n}이(가) 되어야 합니다.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "주장이 예측하는 값: n에 각 주장 비율을 곱한 것입니다. 봉지를 열기 전에 H₀만으로 계산합니다.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "색깔별 관측값에서 기대값을 뺀 값입니다. 양수도 있고 음수도 있으며 합은 0이 되므로, 더하기 전에 각각 제곱합니다.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `기여값 (O − E)²/E를 색깔별로 한 블록씩 쌓았습니다. 쌓인 높이가 χ²입니다. 점선은 α = ${G.alpha}에서 df = ${M.DF}일 때의 임곗값입니다.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `주장된 구성(검정)에서 정확히 무작위로 뽑은 ${G.n}개들이 든 봉지 하나를 기대도수(파랑)와 비교합니다. H₀이 참이어도 도수는 어긋납니다.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "아직 없음"]]; } },
  simDots: { text: `점 하나는 모의 봉지 하나의 χ²입니다. 빨간 점은 실제 봉지의 ${f2(M.CHI)} 이상인 것이며, 그 비율이 p-값의 추정치입니다.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ 관측값", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `df = ${M.DF}인 χ² 밀도를 봉지 ${M.SIM.n}개 규모로 맞춘 것입니다. 점들이 그 아래를 채웁니다.`, facts: () => [["곡선의 평균", `${M.DF}`], ["점들의 평균", f2(M.SIM_MEAN)]] },
  simObs: { text: "실제 봉지의 χ²입니다. 우연만으로 이만큼 오른쪽까지 가는 경우가 얼마나 되는지가 문제입니다.", facts: () => [['χ²', f2(M.CHI)], ["모의실험 p", f3(simP)]] },
  pdf: { text: `df = ${M.DF}인 χ² 분포: 주장이 참이라면 봉지마다 통계량이 어떻게 달라지는지를 보여 줍니다.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "p-값: 관측된 χ² 이상인 부분의 넓이입니다. 오른쪽 꼬리만 셉니다. χ²가 크면 H₀에 반대되는 증거이고, 작으면 아닙니다.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "봉지에서 구한 관측 χ².", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `임곗값: 이 값보다 오른쪽에 넓이의 5%가 있습니다. 이를 넘는 χ²는 p < ${G.alpha}입니다.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "χ² 분포족의 네 곡선입니다. 모두 오른쪽으로 치우쳐 있고 음수가 되지 않으며, df가 클수록 곡선이 오른쪽으로 이동하고 더 대칭에 가까워집니다.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "χ² 곡선 하나와 그 평균으로, 평균은 df와 같습니다. 곡선은 0에서 시작하고 꼬리 때문에 오른쪽으로 끌립니다.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `칸마다 한 블록씩 나타낸 관측도수입니다. 성인 ${M.NT}명의 무작위 표본 하나입니다.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "두 변수가 독립일 때의 기대도수(파란 유령): 행 합계 × 열 합계 / 표 전체 합계입니다. 빨간 뚜껑은 지금 계산 중인 칸입니다.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["행 합계", `${M.ROWT[i]}`], ["열 합계", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "각 행과 열의 합계입니다. 기대도수는 이 합계만으로 만들어집니다.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "각 칸의 (O − E)²/E입니다. 가장 높은 칸이 표가 독립에서 가장 많이 벗어난 곳을 보여 줍니다.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "아홉 개의 기여값을 쌓은 것: 표의 χ²입니다.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `df = ${M.DF_T}인 χ² 분포입니다.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "표의 p-값: 그 χ² 바깥쪽의 넓이입니다.", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "표의 χ².", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `α = ${T.alpha}에서 df = ${M.DF_T}일 때의 임곗값입니다.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "모집단 셋에서 각각 따로 무작위 표본을 뽑고, 변수 하나를 기록합니다. 각 행에 몇 명이 들어가는지는 미리 정해져 있습니다. 검정: 분포가 같은가?", facts: () => [['samples', '3'], ['variables', "1 (뉴스 출처)"], ['test', "χ² 동질성"]] },
  indep: { text: "모집단 하나에서 무작위 표본 하나를 뽑고, 각 사람에 대해 변수 두 개를 기록합니다. 전체 합계만 정해져 있습니다. 검정: 두 변수가 연관되어 있는가?", facts: () => [['samples', '1'], ['variables', "2 (연령, 뉴스 출처)"], ['test', "χ² 독립성"]] },
  c1p: { text: "표본 하나, 결과가 둘인 변수 하나를 주장된 p와 비교합니다.", facts: () => [['procedure', "p에 대한 일표본 z"]] },
  c2p: { text: "독립인 표본 둘(또는 처리 집단 둘), 결과가 둘인 변수 하나입니다.", facts: () => [['procedure', "p₁ − p₂에 대한 이표본 z"]] },
  cGof: { text: "표본 하나, 범주가 여러 개인 변수 하나를 주장된 분포와 비교합니다.", facts: () => [['procedure', "χ² 적합도"], ['df', "k − 1"]] },
  cHom: { text: "표본 또는 집단 여러 개, 범주형 변수 하나: 분포가 일치하는가?", facts: () => [['procedure', "χ² 동질성"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "표본 하나, 범주형 변수 둘: 서로 연관되어 있는가?", facts: () => [['procedure', "χ² 독립성"], ['df', "(r − 1)(c − 1)"]] },
};
