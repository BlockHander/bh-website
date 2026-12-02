// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The project comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ex = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: "8장", title: "조사하고 발표하기", sub: "질문, 메모, 자료, 말하기",
    body: `
      <p class="lede">조사란 진짜 궁금한 질문의 답을 알아내고, 알게 된 것을 나누는 일입니다.</p>
      ${ex(M.QUESTION)}
      <p>그림은 조사 순환 고리입니다. 빨간 막대는 조사 계획이며, 묻기, 찾기, 메모하기, 나누기로 돌아갑니다. 답을 얻으면 새로운 질문이 생기고, 순환 고리가 다시 시작되기도 합니다.</p>`,
    cam: cam('cycle', 9, { az: -6, el: 6 }), lit: 'cyProject', look: {}, scene: 'cycle',
    fig: "조사 순환 고리",
  },
  {
    kicker: "8.1 · 3–5학년", title: "짧은 조사 계획", sub: "질문에서 답까지",
    body: `
      <p class="lede">짧은 조사는 정말 알고 싶은 질문으로 시작해서, 그 질문에 답할 수 있게 되면 끝납니다.</p>
      ${rows(['step', "하는 일"], M.CYCLE)}
      <p>좋은 조사 질문은 너무 크지도(“What are birds?”) 너무 작지도(“What color is a hummingbird?”) 않습니다. 답하려면 여러 가지 사실이 필요한 질문이어야 합니다.</p>
      <p>자료를 여러 개 쓰면 서로 맞는지 확인할 수 있습니다.</p>`,
    cam: cam('cycle', 9, { az: 6, el: 4 }), lit: 'cyStations', look: {}, scene: 'cycle',
    fig: "묻기, 찾기, 메모하기, 나누기",
  },
  {
    kicker: "8.2 · 3–5학년", title: "메모하기", sub: "사실을 모으고 나누기",
    body: `
      <p class="lede">메모는 짧게 합니다. 필요한 사실만 몇 마디로 적습니다. 하면서 묶음으로 나누세요.</p>
      ${rows(['note', 'group'], M.NOTES)}
      <p>사실마다 어디서 나왔는지 적어 두세요. 마지막에는 <b>출처</b>를 목록으로 적습니다.</p>
      <ul class="rules">${M.SOURCES.map(([, s]) => `<li>${s}</li>`).join('')}</ul>
      <p>그 출처를 믿어도 되는지 확인하세요. 누가 만들었나요? 그 주제를 잘 아는 사람인가요? 최신 내용인가요?</p>`,
    cam: cam('notes', 11.5, { az: -6, el: 4, dx: -1 }), lit: 'ntCards', look: {}, scene: 'notes',
    fig: "출처에서 얻은 메모, 나누기",
  },
  {
    kicker: "8.3 · 4–5학년", title: "바꾸어 쓰기와 인용하기", sub: "자료의 생각을 정직하게 쓰기",
    body: `
      <p class="lede">자료에 나온 내용을 쓸 때는 내 말로 바꾸어 쓰거나 그대로 인용합니다. 어느 쪽이든 출처를 밝힙니다.</p>
      ${ex(M.SOURCE3.join(' '))}
      <p><b>바꾸어 쓰기</b>는 사실은 그대로 두고 낱말을 바꿉니다: <i>${M.PARA3.join(' ')}</i></p>
      <p><b>인용</b>은 정확한 낱말 그대로 큰따옴표 안에 씁니다.</p>
      ${ex(M.QUOTE3)}
      <p>다른 사람의 말을 베껴서 내 것처럼 내놓는 일은 <b>표절</b>입니다. 부정행위의 한 가지입니다.</p>`,
    cam: cam('para', 15, { az: 6, el: 4, dy: 0.2 }), lit: 'paNew', look: {}, scene: 'para',
    fig: "같은 사실, 새로운 낱말로",
  },
  {
    kicker: "8.4 · 3–5학년", title: "토론", sub: "모둠에서 말하고 듣기",
    body: `
      <p class="lede">좋은 토론에서는 모두가 차례를 얻고, 저마다 다른 사람이 한 말 위에 자기 생각을 쌓습니다.</p>
      <ul class="rules">${M.RULES4.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>말머리 문장이 도움이 됩니다.</p>
      <ul class="rules">${M.STEMS.map(s => `<li><i>${s}</i></li>`).join('')}</ul>
      <p>끝에서는 모둠이 무엇을 정했고 아직 무엇이 궁금한지 정리합니다.</p>`,
    cam: cam('circle', 8, { az: 6, el: 18, dy: 0.2 }), lit: 'dsToken', look: {}, scene: 'circle',
    fig: "차례 지키기",
  },
  {
    kicker: "8.5 · 3–5학년", title: "발표하기", sub: "시각 자료를 곁들여 여러 사람 앞에서 말하기",
    body: `
      <p class="lede">발표는 내가 알게 된 것을 나누는 일입니다. 차례대로, 사실과 세부 내용을 넣어 말하고, 청중이 눈으로도 볼 수 있게 도와주세요.</p>
      ${rows(["할 일", 'how'], M.TIPS)}
      <p>포스터, 그림, 짧은 영상 같은 <b>시각 자료</b>는 장식이 아니라 중심 생각을 더 분명하게 해 주어야 합니다. 그림에서는 발표자가 해당 부분에 이르면 그 판에 불이 켜집니다.</p>
      <p>먼저 소리 내어 연습하세요. 시간도 재 보세요.</p>`,
    cam: cam('present', 11.5, { az: 10, el: 8, dx: 0.6, dy: 0.4 }), lit: 'prSpeaker', look: {}, scene: 'present',
    fig: "발표자, 포스터, 청중",
  },
  {
    kicker: "8.6 · 3–5학년", title: "듣기", sub: "발표자의 까닭과 근거 듣기",
    body: `
      <p class="lede">좋은 청중은 그냥 듣기만 하지 않습니다. 발표자가 한 말을 <b>까닭</b>과 그 까닭의 <b>근거</b>로 나누어 정리합니다.</p>
      ${rows(['heard', "그것은"], M.TALK.map(([k, t]) => [t, k]))}
      <p>그다음 들은 내용에 대해 질문하세요. “Where did you find that?” 또는 “Can you give an example?”</p>
      <p>뒤에 근거가 없는 까닭을 찾아보세요. 바로 그곳이 질문할 곳입니다.</p>`,
    cam: cam('listen', 12.5, { az: -6, el: 6, dx: 0.8, dy: 0.4 }), lit: 'lsPoints', look: {}, scene: 'listen',
    fig: "까닭과 근거 나누기",
  },
];

export const PLATES = {
  cyStations: { text: "조사 계획의 네 단계.", facts: () => M.CYCLE },
  cyProject: { text: "조사 계획이 순환 고리를 돕니다.", facts: s => [['now', M.CYCLE[Math.floor(M.lap1(s.c)) % M.CYCLE.length][0]], ['question', M.QUESTION]] },
  ntSources: { text: "사실이 나오는 곳.", facts: () => M.SOURCES },
  ntCards: { text: "카드마다 사실 하나, 묶음으로 나눔.", facts: () => M.NOTES },
  paSource: { text: "자료의 정확한 낱말.", facts: () => [['source', M.SOURCE3.join(' ')]] },
  paNew: { text: "같은 사실을 새로운 낱말로. 파란 낱말만 그대로 남깁니다.", facts: () => [['paraphrase', M.PARA3.join(' ')], ['kept', M.KEPT.join(', ')]] },
  dsTable: { text: "토론 모둠.", facts: () => [['students', String(M.N4)]] },
  dsToken: { text: "발언 막대: 가진 사람이 말합니다.", facts: s => [['speaker', `student ${M.talk4(s.c) + 1}`]] },
  prSpeaker: { text: "발표자.", facts: () => M.TIPS.slice(0, 3) },
  prPoster: { text: "시각 자료를 판마다.", facts: s => [['panel', M.PANELS[M.panel5(s.c)]]] },
  prAudience: { text: "청중.", facts: () => [['listeners', '8']] },
  lsSpeaker: { text: "짧은 발표를 하는 발표자.", facts: () => [['reasons', '2'], ['evidence', '2']] },
  lsListener: { text: "들은 것을 나누는 듣는 사람.", facts: () => [["나눔", "까닭, 근거"]] },
  lsPoints: { text: "발표자가 한 말, 나눈 모습.", facts: () => M.TALK.map(([k, t]) => [k, t]) },
};
