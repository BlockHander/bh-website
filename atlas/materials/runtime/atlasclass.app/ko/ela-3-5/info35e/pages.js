// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: "4장", title: "정보 글 읽기", sub: "중심 생각, 글의 구조, 근거, 기록",
    body: `
      <p class="lede">정보를 전하는 글은 현실 세계에 대한 사실을 알려 줍니다: 기사, 교과서, 웹사이트, 방법을 알려 주는 안내서.</p>
      ${text(M.BEES.join(' '), "Atlas를 위해 쓴 “The Busy Hive”")}
      <p>좋은 글은 모두 하나의 <b>중심 생각</b>을 중심으로 짜여 있고, 탁자 윗판을 받치는 다리처럼 <b>핵심 세부 내용</b>이 그것을 받칩니다. 그것이 이 그림입니다.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: "핵심 세부 내용이 받치는 중심 생각",
  },
  {
    kicker: "4.1 · 3–5학년", title: "중심 생각과 핵심 세부 내용", sub: "주로 무엇에 대한 글인지",
    body: `
      <p class="lede"><b>중심 생각</b>은 글이 주제에 대해 말하는 가장 중요한 요점입니다. <b>핵심 세부 내용</b>이 그것을 뒷받침합니다.</p>
      <p>“The Busy Hive”의 주제는 꿀벌입니다. 중심 생각은 이렇습니다: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>세부 내용이 모두 핵심인 것은 아닙니다. “${M.BEES[4]}”는 흥미롭지만, 빼도 중심 생각은 그대로 서 있습니다. 그림에서는 그것이 떠내려갑니다.</p>
      <p>중심 생각을 찾으려면 이렇게 물어보세요. 대부분의 문장이 주제에 대해 무엇을 말해 주고 있나요? 제목, 첫 문장, 마지막 문장을 확인하세요.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: "핵심 세부 내용이 생각을 받침",
  },
  {
    kicker: "4.2 · 3–4학년", title: "글의 구성 요소(text features)", sub: "글 말고도 도움이 되는 것",
    body: `
      <p class="lede"><b>글의 구성 요소</b>는 정보를 찾고 이해하는 데 도움이 되는 한 쪽의 여러 부분입니다.</p>
      ${rows(['feature', "하는 일"], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>읽기 전에는 구성 요소를 훑어보고 글이 무엇을 다룰지 알아보세요. 읽은 뒤에는 구성 요소를 이용해 사실을 빨리 찾으세요.</p>
      <p>그림, 도표, 지도, 차트는 글이 말해 주지 않는 정보를 줍니다. 문장만큼 꼼꼼히 읽으세요.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: "한 쪽의 구성 요소",
  },
  {
    kicker: "4.3 · 4–5학년", title: "글의 구조(text structure)", sub: "글이 짜여 있는 방식",
    body: `
      <p class="lede">글쓴이는 정보를 <b>글의 구조</b>라고 하는 틀에 맞춰 정리합니다. <b>신호어</b>(signal words)가 각 구조를 알려 줍니다.</p>
      ${rows(['structure', "그것이 보여 준다", "신호어(signal words)"], M.STRUCT)}
      <p>“The Busy Hive”는 설명하는 글입니다. 한 가지 주제에 대한 사실을 알려 줍니다. 요리법은 순서에 따른 글입니다. 강이 왜 범람하는지를 다루는 기사는 원인과 결과의 글입니다.</p>
      <p>구조를 알면 메모하기가 쉬워집니다. 순서는 번호를 매긴 목록에, 비교는 벤 다이어그램에 넣습니다.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: "글을 정리하는 5가지 방법",
  },
  {
    kicker: "4.4 · 3–5학년", title: "원인과 결과", sub: "어떻게, 왜 그런지 설명하기",
    body: `
      <p class="lede"><b>원인</b>은 어떤 일이 일어나는 까닭입니다. <b>결과</b>는 일어나는 일입니다. 흔히 결과 하나가 다음 일의 원인이 됩니다.</p>
      ${text("The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.", "Atlas를 위해 쓴 “Where Rain Comes From”")}
      <p>그림에서는 단계들이 도미노처럼 차례로 쓰러집니다:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>과학의 과정이나 역사 속 한 시기를 설명할 때는 <i>because</i>, <i>so</i>, <i>as a result</i> 같은 말을 써서 무엇이 무엇을 일으켰는지 보여 주세요.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: "결과마다 다음 일을 일으킴",
  },
  {
    kicker: "4.5 · 3–5학년", title: "이유와 근거", sub: "글쓴이가 요점을 뒷받침하는 방법",
    body: `
      <p class="lede">글쓴이는 <b>요점</b>을 말하고 <b>이유</b>로 그것을 뒷받침합니다. 좋은 이유는 <b>근거</b>, 곧 사실, 숫자, 보기 위에 서 있습니다.</p>
      <p>요점: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? "<i>제시되지 않음</i>"]))}
      <p>세 번째 이유에는 근거가 없어서 약합니다. 그림에서는 그 기둥이 흔들립니다.</p>
      <p>글을 읽을 때 이렇게 물어보세요. 글쓴이는 어떤 이유를 들고 있나요? 그 이유마다 어떤 근거가 받치고 있나요? 사실이 뒷받침하지 않는 이유는 의견일 뿐입니다.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: "이유와 근거가 받치는 요점",
  },
  {
    kicker: "4.6 · 4–5학년", title: "직접 경험한 글과 전해 들은 글", sub: "그 자리에 있었던 사람은 누구인가",
    body: `
      <p class="lede"><b>직접 경험한 글</b>(firsthand account)은 그 자리에 있었던 사람이 쓴 글입니다. <b>전해 들은 글</b>(secondhand account)은 나중에 그 일을 알게 된 사람이 쓴 글입니다.</p>
      ${text(M.FIRST, "직접 경험한 글: Atlas를 위해 쓴 일기")}
      ${text(M.SECOND, "전해 들은 글: Atlas를 위해 쓴 뉴스 기사")}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', "<i>I</i>, <i>we</i>", "<i>he</i>, <i>she</i>, <i>they</i>"], ['gives', "느낌과 감각", "사실, 숫자, 날짜"], ['from', "그 자리에 있었던 기억", "기록, 인터뷰, 조사"]])}
      <p>전체 모습을 알려면 둘 다 읽으세요. 어떤 느낌이었는지는 소녀만 알려 주고, 비용이 얼마였는지는 기자만 알려 줍니다. 두 글을 함께 읽으면 한 주제에 대해 더 많이 알고 쓰거나 말할 수 있습니다.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: "그 자리에 있었던 사람과 없었던 사람",
  },
];

export const PLATES = {
  mnIdea: { text: "중심 생각: 글 전체가 주로 무엇에 대한 것인지.", facts: () => [["핵심 생각", M.MAIN]] },
  mnDetails: { text: "중심 생각을 받치는 핵심 세부 내용.", facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: "흥미롭지만, 이것이 없어도 중심 생각은 그대로입니다.", facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: "기사 한 쪽: 줄은 그 글입니다.", facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: "쪽의 특징을 하나씩 밝혀 보여 줍니다.", facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: "다섯 가지 글의 짜임을 각각 도형으로 나타냈습니다: 설명, 순서, 비교와 대조, 원인과 결과, 문제와 해결.", facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ["신호어(signal words)", M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: "도미노 하나가 한 단계입니다. 하나가 쓰러지면 다음 것이 쓰러집니다.", facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: "글쓴이의 요점.", facts: () => [['point', M.POINT]] },
  spReasons: { text: "요점을 뒷받침하는 까닭.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: "까닭 아래에서 받쳐 주는 사실.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? "근거 없음"]) },
  acEvent: { text: "일어난 일: 다리가 열렸습니다.", facts: () => [['event', "the Riverside Bridge opens"]] },
  acFirst: { text: "증인: 그곳에 있었습니다.", facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: "기자: 나중에 알게 되었습니다.", facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
