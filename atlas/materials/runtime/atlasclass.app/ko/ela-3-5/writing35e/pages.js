// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The report and the story come from model.js. Kickers name the Common Core standards.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sample = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "6단원", title: "정보 글과 이야기 글 쓰기", sub: "묶음으로 모은 사실, 차례대로 쓴 이야기",
    body: `
      <p class="lede">설명하는 글은 독자에게 어떤 주제에 대해 가르쳐 줍니다. 이야기 쓰기는 이야기를 들려줍니다. 둘 다 계획이 필요합니다.</p>
      <p>${M.TOPIC.toLowerCase()}에 대한 보고서를 쓰기 전에 사실을 나누세요. 그림에서는 사실마다 그 하위 주제의 상자로 떨어집니다: ${M.GROUPS.join(', ')}.</p>
      <p>상자 하나가 문단 하나가 됩니다. 이 한 단계로 메모 더미가 보고서가 됩니다.</p>`,
    cam: cam('sortbox', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'gbFacts', look: {}, scene: 'sortbox',
    fig: "하위 주제별로 나눈 사실",
  },
  {
    kicker: "6.1 · 3–5학년", title: "소개하고 묶기", sub: "보고서의 모양",
    body: `
      <p class="lede">설명하는 글은 <b>주제를 소개</b>하면서 시작하고, 그다음 <b>관련된 정보를 묶어서</b> 씁니다.</p>
      ${rows(['subtopic', 'facts'], M.GROUPS.map((g, i) => [g, M.FACTS.filter(f => f[1] === i).map(f => f[0]).join('; ')]))}
      <p>묶음마다 문단이 하나씩 있고, 흔히 <b>소제목</b>도 하나씩 붙습니다. 그림, 도표, 차트도 설명하는 데 도움이 됩니다.</p>
      ${sample("Octopuses are some of the strangest animals in the sea. They have amazing bodies, clever ways to catch food, and even cleverer ways to hide.")}
      <p>이 서론은 주제를 밝히고 세 묶음을 미리 알려 줍니다.</p>`,
    cam: cam('sortbox', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'gbBoxes', look: {}, scene: 'sortbox',
    fig: "하위 주제 셋, 문단 셋",
  },
  {
    kicker: "6.2 · 4–5학년", title: "주제를 발전시키기", sub: "사실, 정의, 예, 인용",
    body: `
      <p class="lede">문단은 여러 종류의 정보로 생각을 <b>발전시킬</b> 때 탄탄해집니다.</p>
      ${rows(['kind', 'example'], M.KINDS)}
      <p>종류를 섞어 쓰세요. 정의는 새 낱말을 읽는 사람에게 도움이 되고, 예는 사실을 쉽게 떠올리게 하며, 전문가의 인용은 무게를 더합니다.</p>
      <p>주제를 정리하는 <b>맺음 문장</b>으로 끝맺으세요. “Octopuses survive by being clever.”</p>`,
    cam: cam('develop', 9.5, { az: -6, el: 6, dx: -0.6, dy: 0.6 }), lit: 'dvPieces', look: {}, scene: 'develop',
    fig: "쌓아 올린 주제",
  },
  {
    kicker: "6.3 · 4–5학년", title: "정확한 낱말", sub: "거의 맞는 낱말이 아니라 딱 맞는 낱말",
    body: `
      <p class="lede"><b>정확한</b> 낱말은 내가 뜻하는 바를 그대로 말합니다. 읽는 사람이 보고, 듣고, 이해하는 데 도움이 됩니다.</p>
      ${rows(['vague', 'precise'], M.PRECISE)}
      <p>설명하는 글에는 그 분야의 낱말인 <b>분야별 어휘</b>도 씁니다: ${M.DOMAIN.map(w => `<i>${w}</i>`).join(', ')}. 처음 쓸 때 낱말마다 설명하세요.</p>
      <p>이야기에서는 힘 있는 동사와 감각을 나타내는 낱말이 같은 일을 합니다. “the dog went”가 아니라 “the dog bolted.”</p>`,
    cam: cam('precise', 9.5, { az: 6, el: 4, dx: -1.2, dy: 0 }), lit: 'prPrecise', look: {}, scene: 'precise',
    fig: "막연한 낱말 바꾸기",
  },
  {
    kicker: "6.4 · 3–5학년", title: "이야기 쓰기", sub: "화자, 인물, 차례대로 일어나는 사건",
    body: `
      <p class="lede"><b>서사</b>는 실제로 있었거나 지어낸 사건을 들려줍니다. 먼저 <b>상황</b>을 정합니다. 누가, 어디서, 무슨 일이 일어나는지입니다.</p>
      ${rows(['part', 'event'], M.STORY)}
      <p>화자와 인물을 일찍 소개하세요. 그다음 말이 되는 차례로 사건이 펼쳐지게 해서 사건 하나가 다음 사건으로 이어지게 하세요.</p>
      <p>가장 좋은 이야기는 <b>문제</b>를 중심으로 합니다. 여기서는 높은 다이빙대에 대한 Maya의 두려움입니다.</p>`,
    cam: cam('timeline', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'tlMaya', look: {}, scene: 'timeline',
    fig: "이야기를 사건별로",
  },
  {
    kicker: "6.5 · 3–5학년", title: "말하지 말고 보여 주기", sub: "대사와 묘사",
    body: `
      <p class="lede">인물이 어떻게 느끼는지 독자에게 말해 주는 대신, 행동, 대사, 세부 내용으로 <b>보여</b> 주세요.</p>
      ${sample(M.TELL)}
      <p>이것은 말해 주는 글입니다. 이것은 보여 주는 글입니다.</p>
      ${sample("Maya’s knees shook on the ladder. She counted the steps out loud. At the top, her toes curled over the edge. “Is it always this high?” she whispered.")}
      <p>독자는 Maya가 긴장했다는 것을 스스로 알아내고 함께 느낍니다. <b>대사</b>(인물이 하는 말)와 <b>묘사</b>(인물이 하는 행동, 눈에 보이고 들리고 느껴지는 것)가 보여 주는 일을 합니다.</p>`,
    cam: cam('show', 10, { az: 6, el: 4, dy: 0.4 }), lit: 'swShow', look: {}, scene: 'show',
    fig: "인물 둘레에 보여 주는 세부 내용",
  },
  {
    kicker: "6.6 · 3–5학년", title: "이어 주는 말과 맺음", sub: "시간을 따라 움직이고, 잘 끝맺기",
    body: `
      <p class="lede"><b>이어 주는 말</b>은 일이 언제 일어나는지 독자에게 알려 주고, 이야기가 장소와 사람 사이를 옮겨 가도록 도와줍니다.</p>
      ${rows(["보여 주기", 'transitions'], M.TRANSITIONS)}
      <p>그림에서 Maya의 이야기는 한 선 위에, 아빠의 이야기는 다른 선 위에 놓여 있습니다. <i>Meanwhile</i>과 <i>at the same moment</i>가 둘 사이를 건너뜁니다.</p>
      <p>사건에서 자연스럽게 이어지며 마무리된 느낌을 주는 <b>결말</b>로 끝맺으세요.</p>
      ${sample(M.ENDING)}`,
    cam: cam('tracks', 11, { az: -6, el: 6 }), lit: 'trToken', look: {}, scene: 'tracks',
    fig: "이어 주는 말로 이은 두 줄의 사건",
  },
];

export const PLATES = {
  gbBoxes: { text: "하위 주제마다 상자가 하나, 상자마다 문단이 하나가 됩니다.", facts: () => M.GROUPS.map((g, i) => [g, `${M.FACTS.filter(f => f[1] === i).length} facts`]) },
  gbFacts: { text: "사실마다 그 하위 주제로 나뉨.", facts: () => M.FACTS.map(([t, g]) => [M.GROUPS[g], t]) },
  dvTopic: { text: "문단이 발전시키는 주제.", facts: () => [['topic', "문어가 몸을 숨기는 방법"]] },
  dvPieces: { text: "정보의 종류마다 주제에 보탬이 됩니다.", facts: () => M.KINDS.map(([k]) => [k, 'added']) },
  prVague: { text: "막연한 낱말: 거의 맞음.", facts: () => M.PRECISE.map(p => [p[0], '→ ' + p[1]]) },
  prPrecise: { text: "정확한 낱말: 딱 맞음.", facts: () => M.PRECISE.map(p => [p[1], "대신 " + p[0]]) },
  tlEvents: { text: "차례대로 놓은 사건.", facts: () => M.STORY.map(([p, t]) => [p, t]) },
  tlMaya: { text: "Maya가 이야기 속을 움직입니다.", facts: s => [['now', M.STORY[Math.round(M.walk4(s.c))][1]]] },
  swTell: { text: "말해 주는 문장.", facts: () => [['telling', M.TELL]] },
  swMaya: { text: "사다리 꼭대기에 선 Maya.", facts: () => [['feeling', "긴장함 (말하지 않고 보여 줌)"]] },
  swShow: { text: "기분을 보여 주는 세부 내용.", facts: () => M.SHOW.map((t, i) => [`detail ${i + 1}`, t]) },
  trTracks: { text: "동시에 일어나는 두 줄의 사건.", facts: () => M.TRACKS.map((t, r) => [r ? "Dad" : "마야", t.join(' → ')]) },
  trToken: { text: "지금 이야기가 있는 곳, 그리고 거기까지 데려간 이어 주는 말.", facts: s => [['transition', M.HOPS[M.hop6(s.c)][0]]] },
};
