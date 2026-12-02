// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "5장", title: "읽으며 배우기", sub: "사실을 알려 주는 책",
    body: `
      <p class="lede">어떤 책은 이야기를 들려줘요. 어떤 책은 실제 사물에 대한 <b>사실</b>을 가르쳐 줘요.</p>
      ${text}
      <p>이 단원에서는 이런 책에서 배우는 방법을 알아봐요.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "가르쳐 주는 책",
  },
  {
    kicker: "5.1 · 유치원–2학년", title: "묻고 답하기", sub: "who, what, when, where (누가, 무엇을, 언제, 어디서)",
    body: `
      <p class="lede">읽으면서 질문을 해 보세요. 그다음 글에서 답을 찾아요.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "질문과 답",
  },
  {
    kicker: "5.2 · 유치원과 1학년", title: "중심 소재", sub: "그리고 중요한 세부 내용",
    body: `
      <p class="lede"><b>중심 소재</b>는 글이 주로 무엇에 관한 것인지예요.</p>
      <p>여기서 중심 소재는 <b>${M.TOPIC2.toLowerCase()}</b>예요.</p>
      <p><b>중요한 세부 내용</b>은 소재에 대해 더 알려 주는 사실이에요.</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "소재와 그 세부 내용",
  },
  {
    kicker: "5.3 · 1–2학년", title: "쪽의 부분", sub: "글의 보조 요소",
    body: `
      <p class="lede">가르쳐 주는 책에는 도움이 되는 부분이 있어요.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b>은(는) ${d}.</li>`).join('')}</ul>
      <p>읽기 전에 이런 부분을 살펴보세요.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "제목, 그림, 사진 설명, 굵은 낱말",
  },
  {
    kicker: "5.4 · 1–2학년", title: "가르쳐 주는 그림", sub: "도해",
    body: `
      <p class="lede"><b>도해</b>는 이름표가 붙은 그림이에요. 글만으로는 보여 줄 수 없는 것을 보여 줄 수 있어요.</p>
      <p>이 도해는 개구리가 자라는 모습을 보여 줘요. ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>화살표는 순서를 보여 줘요. 개구리가 다시 알을 낳기 때문에 화살표가 동그랗게 돌아요.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "개구리의 한살이",
  },
  {
    kicker: "5.5 · 2학년", title: "순서대로 하는 단계", sub: "first, next, then, last",
    body: `
      <p class="lede">어떤 글은 무언가를 하는 방법을 알려 줘요. 단계는 순서대로 나와요.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>first, next, then, last 같은 낱말이 순서를 보여 줘요.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "씨앗 심기",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "사실을 가르쳐 주는 책입니다.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `우리가 읽는 책: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "책에서 가져온 한 문장입니다.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "읽으면서 해 볼 질문입니다.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "질문에 답이 되는 낱말입니다.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "글이 주로 말하는 것입니다.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "소재에 대한 사실입니다.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "세부 내용마다 소재에 대해 알려 줍니다.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "가르쳐 주는 책의 한 쪽입니다.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "제목은 이 쪽이 무엇에 관한 것인지 알려 줍니다.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "그림은 올챙이를 보여 줍니다.", facts: () => [['shows', "a tadpole"]] },
  caption3: { text: "사진 설명은 그림에 대해 알려 줍니다.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "쪽에 있는 글입니다.", facts: () => [['lines', '4']] },
  bold3: { text: "굵은 낱말은 중요한 낱말입니다.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "지금 보고 있는 쪽의 부분입니다.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "화살표는 순서를 보여 줍니다.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "지금 보고 있는 단계입니다.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "지금 하고 있는 단계입니다.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
