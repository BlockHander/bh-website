// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const TEN = { target: [ST.ten, 2.0, 0.4], az: 0, el: 12, dist: 56 };
const group = g => M.TEN.filter(t => t[2] === g);

export const PAGES = [
  {
    kicker: "5장", title: "권리 장전과 시민권", sub: "권리, 그리고 그것을 지키는 방법",
    body: `
      <p class="lede">헌법의 첫 수정 조항 10개를 <b>권리장전</b>이라고 합니다. 정부가 빼앗을 수 없는 자유를 적어 놓은 것입니다.</p>
      <p>그림의 판 하나하나가 수정 조항 하나이고, 차례로 읽힙니다. 헌법은 정부가 어떻게 일하는지 말하고, 권리장전은 정부가 국민에게 해서는 안 되는 일을 말합니다.</p>
      <p>이 단원에서는 10개 조항을 읽고, 수정 조항이 어떻게 더해지는지 보고, 권리와 책임을 가진 시민이 된다는 것이 무슨 뜻인지 생각해 봅니다.</p>`,
    cam: TEN, lit: 'first', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "10개의 수정 조항",
  },
  {
    kicker: '5.1', title: "권리장전 만들기", sub: '1789–1791',
    body: `
      <p class="lede">반연방파는 권리장전을 요구했습니다. 연방파는 비준을 얻으려고 권리장전을 약속했고, 그 약속을 지켰습니다.</p>
      <p>1789년 첫 의회에서 <b>제임스 매디슨</b>은 주 헌법과 버지니아 권리 선언을 바탕으로 수정안을 작성했습니다. ${M.BOR.passed}에 의회는 수정안 ${M.BOR.proposed}개를 주들에 보냈습니다.</p>
      <p>그때 주는 ${M.BOR.states}개였으므로 그 3/4인 ${M.needOf(M.BOR.states, 3 / 4)}개가 비준해야 했습니다. ${M.BOR.ratified}에 권리장전이 된 ${M.BOR.kept}개가 비준되었습니다. (나머지 둘 가운데 하나는 1992년에 수정 헌법 제27조로 마침내 비준되었습니다.)</p>
      <p>권리장전은 처음에는 연방 정부만 제한했습니다. 남북 전쟁 뒤 수정 헌법 제14조는 어떤 주도 “적법한 절차 없이” 생명, 자유, 재산을 빼앗을 수 없다고 했고, 법원은 나중에 권리장전의 대부분을 주에도 적용했습니다.</p>`,
    cam: TEN, lit: 'other', look: { first: 1, accused: 1, other: 1 }, scene: 'ten',
    fig: "권리장전, 1791년 비준",
  },
  {
    kicker: '5.2', title: "수정 헌법 제1조", sub: "다섯 가지 자유",
    body: `
      <p class="lede">수정 헌법 제1조는 한 문장으로 다섯 가지 자유를 보호합니다.</p>
      <blockquote>“${M.FIRST}”</blockquote>
      <table class="data"><tr><th>자유</th><th>보호하는 것</th></tr>
        ${row('religion', "정부는 공식 교회를 세우거나 사람들이 신앙을 실천하는 것을 막을 수 없다")}
        ${row('speech', "정부를 비판하는 것까지 포함해 생각하는 바를 말하는 것")}
        ${row('press', "신문과 다른 언론이 정부의 허락 없이 내용을 발표하는 것")}
        ${row('assembly', "모임이나 항의 행진처럼 평화롭게 모이는 것")}
        ${row('petition', "정부에 문제를 해결해 달라고 요구하는 것")}</table>
      <p>이 권리에도 한계가 있습니다. 예를 들어 법원은 정부가 폭력을 위협하는 말을 처벌할 수 있다고 판결했고, 남의 평판을 해치는 거짓말을 한 사람은 소송을 당할 수 있습니다. 그러나 정부는 인기 없는 생각을 가졌다는 이유만으로 사람을 처벌할 수 없습니다.</p>`,
    cam: { target: [ST.five, 2.2, 0], az: 0, el: 12, dist: 46 }, lit: 'freedoms', look: {}, scene: 'five',
    fig: "다섯 가지 자유",
  },
  {
    kicker: '5.3', title: "범죄 혐의를 받은 사람의 권리", sub: "수정 조항 IV, V, VI, VIII",
    body: `
      <p class="lede">10개 가운데 4개는 정부가 범죄를 의심하거나 고발한 사람을 보호합니다. 식민지 사람들은 영국 군인이 집을 수색하고 배심원 없이 재판하던 일을 기억하고 있었습니다.</p>
      <ul class="rules">${group('accused').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>수정 헌법 제5조는 누구도 “적법한 절차 없이 생명, 자유, 재산을 박탈당해서는 안 된다”고 합니다. 정부는 공정하게 정해진 절차를 따라야 합니다. 제8조는 이렇게 쓰여 있습니다.</p>
      <blockquote>“${M.EIGHTH}”</blockquote>
      <p>이 권리는 유죄이든 무죄이든 혐의를 받은 모든 사람에게 있습니다. 유죄는 재판에서 결정되고, 그때까지 혐의를 받은 사람은 무죄로 추정됩니다.</p>`,
    cam: TEN, lit: 'accused', look: { accused: 1 }, scene: 'ten',
    fig: "피고인의 권리",
  },
  {
    kicker: '5.4', title: "그 밖의 권리", sub: "수정 조항 II, III, VII, IX, X",
    body: `
      <ul class="rules">${group('other').map(([n, w]) => `<li><b>${n}:</b> ${w}.</li>`).join('')}</ul>
      <p>제9조는 매디슨의 걱정에 답합니다. 일부 권리만 적으면 사람들에게 다른 권리가 없다는 뜻으로 보일 수 있다는 걱정입니다. 제9조는 이 목록이 전부가 아니라고 말합니다.</p>
      <p>제10조는 연방제를 요약합니다.</p>
      <blockquote>“${M.TENTH}”</blockquote>`,
    cam: TEN, lit: 'other', look: { other: 1 }, scene: 'ten',
    fig: "그 밖의 권리",
  },
  {
    kicker: '5.5', title: "헌법 개정", sub: "헌법 제5조",
    body: `
      <p class="lede">헌법을 만든 사람들은 헌법이 고쳐져야 할 때가 오리라는 것을 알았습니다. 그래서 제5조에 헌법을 수정하는 방법을 적었습니다. 폭넓은 지지를 받는 변화만 통과하도록 일부러 어렵게 만들었습니다.</p>
      <ol>
        <li><b>발의:</b> 연방 의회 양원의 3분의 2가 찬성합니다 (또는 주의 3분의 2가 전국 대회를 요구합니다. 이 방법은 한 번도 쓰이지 않았습니다).</li>
        <li><b>비준:</b> 주의 3/4가 승인합니다.</li>
      </ol>
      <p>오늘날에는 하원의원 ${M.AMEND.house}명 중 ${M.NEED.house}명, 상원의원 ${M.AMEND.senate}명 중 ${M.NEED.senate}명, 주 ${M.AMEND.states}개 중 ${M.NEED.states}개가 필요합니다. 1789년 이후 더해진 수정 조항은 ${M.AMEND.total}개뿐입니다. 나중에 더해진 것 몇 가지입니다.</p>
      <table class="data"><tr><th>수정 조항</th><th>비준</th><th>내용</th></tr>${M.LATER.map(([n, y, w]) => row(n, y, w)).join('')}</table>`,
    cam: { target: [ST.amend - 2.5, 3.2, 0], az: 0, el: 14, dist: 54 }, lit: 'states50', look: {}, scene: 'amend',
    fig: "3분의 2, 그다음 4분의 3",
  },
  {
    kicker: '5.6', title: "시민: 권리와 책임", sub: "출생 또는 귀화로",
    body: `
      <p class="lede">미국에서 태어난 사람은 누구나 시민입니다(수정 헌법 제14조). 이민자는 <b>귀화</b>로 시민이 될 수 있습니다.</p>
      <p>귀화하려면 보통 나이가 ${M.NAT.age} 이상이어야 하고, 영주권자로 미국에 ${M.NAT.years}년(${M.NAT.married}년은 시민과 결혼한 경우) 살아야 하며, 영어와 시민 교양 시험에 합격하고 충성 서약을 해야 합니다. 그림이 그 길을 걸어갑니다.</p>
      <table class="data"><tr><th>시민이 반드시 해야 할 일</th><th>좋은 시민이 더 하는 일</th></tr>
        ${row("법을 지킨다", "선거에서 투표한다")}
        ${row("세금을 낸다", "사회 문제를 계속 알아본다")}
        ${row("부름을 받으면 배심원으로 봉사한다", "공동체를 돕고 목소리를 낸다")}
        ${row("병역 등록을 한다(18–25세 남성)", "다른 사람의 권리와 의견을 존중한다")}</table>
      <p>헌법의 약속은 권리를 쓰고 자기 몫을 다하는 시민에게 달려 있습니다. 투표가 가장 분명한 예입니다. 수정 헌법 제26조(1971년) 이후 시민은 18세에 투표할 수 있습니다.</p>`,
    cam: { target: [ST.citizen + 1, 1.4, 0], az: 0, el: 20, dist: 46 }, lit: 'newcitizen', look: {}, scene: 'citizen',
    fig: "시민이 되는 길",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  first: { text: "수정 헌법 제1조: 종교, 언론, 출판, 집회, 청원.", facts: () => [['ratified', M.BOR.ratified]] },
  accused: { text: "범죄 혐의를 받은 사람의 권리: 수정 조항 IV, V, VI, VIII.", facts: () => group('accused').map(([n, w]) => [n, w]) },
  other: { text: "그 밖의 권리: 수정 조항 II, III, VII, IX, X.", facts: () => group('other').map(([n, w]) => [n, w]) },
  beam: { text: "수정 헌법 제1조: 한 문장, 다섯 가지 자유.", facts: () => [] },
  freedoms: { text: "수정 헌법 제1조의 다섯 가지 자유.", facts: s => [['now', M.FIVE[M.fiveAt(s.c)]]] },
  congress: { text: "의회는 양원 각각의 3분의 2 찬성으로 수정안을 발의한다.", facts: () => [["하원", `${M.NEED.house} of ${M.AMEND.house}`], ["상원", `${M.NEED.senate} of ${M.AMEND.senate}`]] },
  states50: { text: "수정안은 주의 3/4가 비준해야 한다.", facts: s => [["지금까지 비준된 수", `${M.statesN(s.c)}`], ['needed', `${M.NEED.states} of ${M.AMEND.states}`]] },
  path: { text: "귀화: 이민자가 시민이 되기 위해 밟는 단계.", facts: () => M.STEPS.map((t, i) => [`step ${i + 1}`, t]) },
  newcitizen: { text: "시민이 되는 이민자.", facts: s => [["완료한 단계", `${Math.min(M.stepNow(s.c), M.STEPS.length)} of ${M.STEPS.length}`]] },
  born: { text: "출생에 의한 시민: 미국에서 태어난 모든 사람(수정 헌법 제14조).", facts: () => [] },
};
