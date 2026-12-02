// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BR = { target: [ST.branches, 2.4, 0], az: 0, el: 14, dist: 74 };

export const PAGES = [
  {
    kicker: "4장", title: "헌법", sub: '1781–1790',
    body: `
      <p class="lede">1787년에 쓰인 헌법은 지금도 미국을 다스려요. 오늘날 쓰이는 성문 국가 헌법 중 가장 오래되었어요.</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>첫 말인 “We the People”(우리 국민)은 정부의 권력이 어디서 나오는지를 말해 줘요. 나머지 부분은 그 권력을 나눠요. 서로 견제하는 세 부(건물과 빨간 화살표)로 나누고, 연방 정부와 주 정부로도 나눠요.</p>
      <p>이 단원은 헌법보다 먼저 있던 정부 체제와 그것이 실패한 이유부터 시작해요.</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "삼권과 그 사이의 견제",
  },
  {
    kicker: '4.1', title: "연합 규약", sub: "약한 연방 정부, 1781–1789년",
    body: `
      <p class="lede">최초의 연방 정부는 ${M.ART.inForce}년부터 효력이 있던 <b>연합 규약</b>으로 세워졌어요.</p>
      <p>미국인들은 강한 중앙 정부에 맞서 막 전쟁을 치렀기 때문에 새 정부를 일부러 약하게 만들었어요. 의회는 단원제였고, 주는 크기와 상관없이 <b>한 표</b>씩 가졌어요. 법을 집행할 대통령도 없었고 연방 법원도 없었어요.</p>
      <p>그림은 두 번의 표결을 보여 줘요. 주요 법은 ${M.ART.states}개 주 중 ${M.ART.pass}개 주의 찬성이 필요해서 몇 개 주만으로도 막을 수 있었어요. 규약을 바꾸려면 ${M.ART.amend}개 주 모두의 찬성이 필요했어요. 로드아일랜드가 수입품에 매기는 연방 세금에 반대하자 개정은 실패했어요.</p>
      <table class="data"><tr><th>연합 규약 아래에서 의회는 할 수 없었어요</th><th>그래서</th></tr>
        ${row("세금을 거둬요", "주에 돈을 요청할 수만 있었고, 주들은 조금만 내는 일이 많았어요")}
        ${row("주 사이의 무역을 통제하는 것", "주들이 서로의 물건에 세금을 매겼어요")}
        ${row("주가 법을 따르게 강제하는 것", "법이 자주 무시되었어요")}</table>
      <p>연합 규약은 큰일 하나는 잘 해냈어요. <b>북서부 조례</b>(${M.ART.nwo})는 서부 준주가 대등한 주가 되는 방법을 정했고, 그곳에서 노예제를 금지했어요.</p>
      <p>${M.ART.shays}년에 매사추세츠의 농부들은 빚이 아주 많아서 농장을 빼앗기지 않으려고 법원을 닫았어요. 이것이 <b>셰이스의 반란</b>이에요. 의회에는 도울 군대가 없었어요. 조지 워싱턴과 제임스 매디슨 같은 지도자들은 연방 정부가 더 강해져야 한다고 결론지었어요.</p>`,
    cam: { target: [ST.articles, 1.2, -1.2], az: 0, el: 30, dist: 54 }, lit: 'states', look: {}, scene: 'articles',
    fig: "13개 주, 주마다 한 표",
  },
  {
    kicker: '4.2', title: "제헌 회의", sub: "대타협, 1787년",
    body: `
      <p class="lede">${M.CONV.opened}부터 대표 ${M.CONV.delegates}명이 필라델피아에 모였어요. 연합 규약을 고치려고 보내졌지만, 대신 새 헌법을 썼어요.</p>
      <p>조지 워싱턴이 의장을 맡았어요. 버지니아의 제임스 매디슨이 헌법의 많은 부분을 설계해서 “헌법의 아버지”라고 불려요. 가장 어려운 문제는 의회에서 주를 어떻게 대표하느냐였어요.</p>
      <ul class="rules">
        <li><b>버지니아 안</b>: 양원 모두 인구 기준. 큰 주가 좋아했어요.</li>
        <li><b>뉴저지 안</b>: 연합 규약처럼 단원제에 주마다 한 표. 작은 주가 좋아했어요.</li>
        <li><b>대타협</b>(코네티컷 타협이라고도 해요): 양원제. <b>하원</b>은 인구에 따라 의석이 정해지고, <b>상원</b>은 모든 주가 상원의원 두 명씩 가져요.</li>
      </ul>
      <p>그림은 각 안을 차례로 보여 줘요. 첫 인구 조사 때까지 헌법이 주마다 정해 준 하원 의석을 써서, 하원 ${M.HOUSE}석, 상원 ${M.SENATE}석이에요. 버지니아는 하원의원이 ${M.STATES[9][2]}명이었고, 델라웨어는 ${M.STATES[7][2]}명이었어요. 상원에서는 둘 다 2명이었어요.</p>
      <p>${M.CONV.signed}, 대표 ${M.CONV.signers}명이 헌법에 서명했어요.</p>`,
    cam: { target: [ST.congress, 1.8, 0], az: 0, el: 18, dist: 52 }, lit: 'senate', look: {}, scene: 'congress',
    fig: "세 가지 안에 따른 의회",
  },
  {
    kicker: '4.3', title: "노예제를 둘러싼 타협", sub: "5분의 3, 노예 무역, 도망 노예",
    body: `
      <p class="lede">대표들은 노예제를 두고도 흥정했어요. 원래 헌법에는 “노예제”라는 말이 나오지 않지만, 세 가지 규칙에 영향을 주었어요.</p>
      <ul class="rules">
        <li><b>5분의 3 타협.</b> 남부 주들은 하원 의석을 나눌 때 노예를 인구에 넣어 의석을 더 얻으려 했고, 북부 주들은 반대했어요. 그래서 노예 ${M.FIFTHS.of}명 가운데 ${M.FIFTHS.counted}명을 세기로 합의했어요. 노예에게는 투표권이 없었지만, 이 계산으로 노예주들이 의회에서 더 큰 힘을 얻었어요.</li>
        <li><b>노예 무역.</b> 의회는 ${M.FIFTHS.tradeUntil}년 전에는 노예를 나라 안으로 들여오는 것을 금지할 수 없었어요. (의회는 가능해진 즉시, 1808년 1월 1일부터 노예 무역을 금지했어요.)</li>
        <li><b>도망 노예.</b> 노예 신분에서 벗어나 다른 주로 도망친 사람은 돌려보내야 했어요.</li>
      </ul>
      <p>많은 대표가 노예제를 싫어했고, 일부는 노예제가 저절로 사라지기를 바랐어요. 하지만 남부 주들이 노예제를 위협하는 연방에 가입하지 않을까 두려워했어요. 이 타협들은 주들을 하나로 묶어 주었고, 노예제 문제는 뒷사람들이 싸울 몫으로 남겼어요.</p>`,
    cam: { target: [ST.congress + 2.5, 1.8, 0.8], az: 0, el: 18, dist: 40 }, lit: 'house', look: {}, scene: 'congress',
    fig: "하원 의석",
  },
  {
    kicker: '4.4', title: "삼권 분립", sub: "세 부",
    body: `
      <p class="lede">헌법은 연방 정부의 권력을 세 부에 나눠서, 어느 한 사람이나 한 집단이 모든 권력을 갖지 못하게 해요.</p>
      <table class="data"><tr><th>부</th><th>구성</th><th>하는 일</th><th>조항</th></tr>
        ${row('legislative', "의회: 하원과 상원", "법을 만들어요", 'I')}
        ${row('executive', "대통령", "법을 집행해요", 'II')}
        ${row('judicial', "연방 대법원과 하급 법원", "법이 무슨 뜻인지 정하고 다툼을 해결해요", 'III')}</table>
      <p>이 생각은 프랑스의 작가 몽테스키외에게서 나왔어요. 그는 정부의 권력이 나뉘어 있을 때 자유가 가장 안전하다고 주장했어요. 헌법을 만든 사람들은 한 통치자가 모든 권력을 가지면 어떤 일이 벌어지는지 보았어요. 왕에 맞서 막 전쟁을 치렀으니까요.</p>
      <p>각 부는 서로 다른 방식으로 뽑아요. 하원의원은 유권자가 2년마다, 상원의원은 6년마다(1913년까지는 주 의회가), 대통령은 4년마다 선거인단을 통해 뽑아요. 판사는 대통령이 지명하고 상원이 승인하며, 품행이 바른 동안 일해요.</p>`,
    cam: BR, lit: 'executive', look: {}, scene: 'branches',
    fig: "세 부",
  },
  {
    kicker: '4.5', title: "견제와 균형", sub: "각 부는 다른 부를 제한할 수 있어요",
    body: `
      <p class="lede">권력을 나누는 것만으로는 충분하지 않았어요. 헌법을 만든 사람들은 각 부가 다른 부를 <b>견제</b>하고 제한하는 방법도 주어서 권력이 <b>균형</b>을 이루게 했어요.</p>
      <p>빨간 화살표가 부에서 부로 넘어가는 것을 보세요.</p>
      <ul class="rules">${M.CHECKS.map(([f, t, x]) => `<li>${x}.</li>`).join('')}</ul>
      <p>거부권을 뒤집는 일은 일부러 어렵게 만들었어요. 오늘날 하원은 ${M.OVERRIDE.house}명, 상원은 ${M.OVERRIDE.senate}명이라서 거부권을 뒤집으려면 하원에서 ${M.need(M.OVERRIDE.house)}표, 상원에서 ${M.need(M.OVERRIDE.senate)}표가 필요해요(모든 의원이 투표한다면요).</p>
      <p>법원이 법을 헌법에 어긋난다고 판결하는 힘인 <b>사법 심사</b>는 헌법에 쓰여 있지 않아요. 연방 대법원은 1803년 <i>Marbury v. Madison</i> 사건에서 이 힘을 주장했어요(6단원).</p>`,
    cam: BR, lit: 'checks', look: {}, scene: 'branches',
    fig: "견제와 균형",
  },
  {
    kicker: '4.6', title: "연방주의", sub: "나라와 주가 나누어 가진 권력",
    body: `
      <p class="lede">헌법은 연방 정부와 주 정부 사이에서도 권력을 나눠요. 이것을 <b>연방주의</b>라고 해요.</p>
      <ul class="rules">
        <li><b>위임된 권한</b>은 연방 정부에 속해요: ${M.POWERS.national.join(', ')}.</li>
        <li><b>유보된 권한</b>은 주에 속해요: ${M.POWERS.state.join(', ')}. 수정헌법 제10조는 연방에 주어지지 않은 권한은 주나 국민에게 남는다고 말해요.</li>
        <li><b>공유 권한</b>은 둘 다 가져요: ${M.POWERS.shared.join(', ')}.</li>
      </ul>
      <p>주 법이 헌법이나 연방 법과 충돌하면 연방 법이 이겨요. 헌법 제6조는 헌법과 연방 법을 “the supreme Law of the Land”라고 불러요. 이것이 <b>연방법 우위 조항</b>이에요.</p>`,
    cam: { target: [ST.federal, 0, 0.6], az: 0, el: 64, dist: 50 }, lit: 'shared', look: {}, scene: 'federal',
    fig: "연방, 공유, 주의 권한",
  },
  {
    kicker: '4.7', title: "비준", sub: "연방파와 반연방파, 1787–1790년",
    body: `
      <p class="lede">헌법은 13개 주 가운데 ${M.NEEDED}개 주가 각각 특별 회의에서 비준(승인)하면 효력을 가지게 되어 있었어요.</p>
      <p>미국인들은 몇 달 동안 논쟁했어요. <b>연방파</b>는 헌법을 지지했어요. 나라가 살아남으려면 더 강한 정부가 필요하다고 했어요. 알렉산더 해밀턴, 제임스 매디슨, 존 제이는 헌법을 옹호하는 신문 글 ${M.FEDERALIST}편을 썼고, 지금은 <i>The Federalist Papers</i>라고 불러요. 패트릭 헨리 같은 <b>반연방파</b>는 강한 연방 정부가 주와 국민의 자유를 짓밟을까 두려워했어요. 무엇보다 <b>권리 장전</b>이 없다는 점에 반대했어요.</p>
      <p>델라웨어가 ${M.RATIFY[0][1]}에 가장 먼저 비준했어요. 뉴햄프셔는 ${M.RATIFY[8][1]}에 아홉 번째로 비준했고, 헌법은 효력을 가졌어요. 하지만 크고 힘센 버지니아와 뉴욕은 아직 결정하지 못했어요. 연방파가 권리 장전을 더하겠다고 약속한 뒤에 비준했어요. 로드아일랜드는 ${M.RATIFY[12][1]}에 마지막으로 비준했어요.</p>
      <p>주가 비준할 때마다 빨갛게 변하는 것을 보세요.</p>`,
    cam: { target: EP(-76.5, 39), az: 0, el: 60, dist: 68 }, lit: 'ratified', look: {}, scene: 'ratify',
    fig: "주별 비준",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  legislative: { text: "입법부인 의회(헌법 제1조): 하원과 상원이 법을 만들어요.", facts: () => [["오늘날의 하원", `${M.OVERRIDE.house} members`], ["오늘날의 상원", `${M.OVERRIDE.senate} members`]] },
  executive: { text: "행정부인 대통령(헌법 제2조): 법을 집행하고 군을 지휘해요.", facts: () => [['term', "4년"]] },
  judicial: { text: "사법부인 연방 대법원(헌법 제3조): 법과 헌법이 무슨 뜻인지에 관한 사건을 판결해요.", facts: () => [["판사는 일해요", "품행이 바른 동안"]] },
  checks: { text: "견제와 균형: 각 부는 다른 두 부를 제한할 수 있어요.", facts: s => [['now', M.CHECKS[M.checkAt(s.c)][2]]] },
  confed: { text: "연합 의회: 단원제, 주마다 한 표.", facts: () => [["주요 법에 필요한 것", `${M.ART.pass} of ${M.ART.states}`], ["개정에 필요한 것", `${M.ART.amend} of ${M.ART.states}`]] },
  states: { text: "연합 규약 아래에서 크기와 상관없이 평등한 13개 주.", facts: s => { const v = M.vote(s.c); return [["표결 대상", v.half ? "헌법 수정" : "주요 법"], ['yes', `${v.need}개 중 ${v.yes}개 필요`]]; } },
  chamber: { text: "헌법에 나온 순서대로, 북쪽에서 남쪽으로 늘어선 13개 주.", facts: s => [["보여 주는 안", M.stepOfPlan(s.c).split(':')[0]]] },
  house: { text: "하원: 인구에 따른 의석.", facts: () => [["최초의 하원", `${M.HOUSE} seats`], ["버지니아", `${M.STATES[9][2]}`], ["델라웨어", `${M.STATES[7][2]}`]] },
  senate: { text: "상원: 모든 주에서 상원의원 두 명.", facts: () => [["최초의 상원", `${M.SENATE} seats`]] },
  national: { text: "위임된 권한, 연방 정부가 가져요.", facts: () => M.POWERS.national.slice(0, 3).map(p => ['', p]) },
  statepw: { text: "유보된 권한, 주가 가져요.", facts: () => M.POWERS.state.slice(0, 3).map(p => ['', p]) },
  shared: { text: "공유 권한, 둘 다 가져요.", facts: () => M.POWERS.shared.map(p => ['', p]) },
  land: { text: "13개 주. 주마다 헌법을 표결하는 특별 회의를 열었어요.", facts: s => [['date', M.monthOf(M.ratYear(s.c))]] },
  ratified: { text: "헌법을 비준한 주들.", facts: s => [["지금까지", `13개 중 ${M.ratifiedBy(M.ratYear(s.c))}개`], ['needed', `${M.NEEDED}`]] },
  notyet: { text: "아직 결정하지 못한 주들.", facts: s => [['left', `${13 - M.ratifiedBy(M.ratYear(s.c))}`]] },
};
