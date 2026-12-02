// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "6단원", title: "쓰기", sub: "의견, 사실, 이야기",
    body: `
      <p class="lede">글쓴이는 자기 생각을 문장으로 써요.</p>
      <p>문장은 <b>대문자</b>로 시작해요. 문장은 <b>마침표</b>, 물음표, 느낌표로 끝나요.</p>
      <p>우리는 생각을 말하고, 사실을 가르치고, 이야기를 들려주려고 글을 써요.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "글쓰기 한 페이지",
  },
  {
    kicker: "6.1 · 유치원과 1학년", title: "내 생각", sub: "의견 쓰기",
    body: `
      <p class="lede"><b>의견</b>은 내가 생각하거나 좋아하는 것이에요.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>의견을 말해요. 이유를 대요. 그리고 끝맺어요.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "의견과 이유",
  },
  {
    kicker: "6.2 · 2학년", title: "이어 주는 말", sub: "because, and, also",
    body: `
      <p class="lede"><b>이음말</b>은 생각을 이어 줘요.</p>
      <p><b>Because</b>는 의견과 그 이유를 이어 줘요: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b>는 이유를 하나 더 더해요: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "생각 잇기",
  },
  {
    kicker: "6.3 · 유치원부터 2학년", title: "가르치려고 쓰는 글", sub: "주제와 사실",
    body: `
      <p class="lede">어떤 글은 가르쳐 줘요. <b>주제</b>에 대한 <b>사실</b>을 알려 줘요.</p>
      <p>먼저 주제를 말해요. 그다음 주제에 대한 사실을 써요. 마무리 문장으로 끝내요.</p>
      <p>여기서 주제는 ${M.TOPIC3.toLowerCase()}이에요. 사실은 ${M.INFO3.filter(([r]) => r === 'fact').length}개 있어요.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "주제와 사실",
  },
  {
    kicker: "6.4 · 유치원부터 2학년", title: "이야기하기", sub: "first, next, then, last",
    body: `
      <p class="lede">이야기는 일어난 일을 <b>차례대로</b> 들려줘요.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>first, next, then, last 같은 때를 나타내는 말이 순서를 보여 줘요.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "네 단계로 쓰는 이야기",
  },
  {
    kicker: "6.5 · 1학년과 2학년", title: "더 좋게 만들기", sub: "자세한 내용 더하기",
    body: `
      <p class="lede">글을 잘 쓰는 사람은 쓴 글을 다시 읽고 더 좋게 고쳐요.</p>
      <p>처음 쓴 글: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>어떤 개예요? 어디에 있나요? 자세한 내용을 더해 보세요: <b>${M.AFTER5.join(' ')}</b></p>
      <p>낱말 ${M.BEFORE5.length}개가 ${M.AFTER5.length}개가 되었어요. 이제 읽는 사람이 눈앞에 그려 볼 수 있어요.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "자세한 내용 더하기",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "문장이 있는 한 페이지.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "페이지의 첫 번째 문장.", facts: () => [["시작은", "대문자"], ["끝은", "마침표"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["이음말", w]] }], [`link2${r}`, { text: `“${w}”이(가) 두 부분을 이어 줘요.`, facts: () => [['word', w]] }]]),
  topic3: { text: `주제는 ${M.TOPIC3.toLowerCase()}이에요.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "주제 문장 다음에 사실이 와요.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "끝맺음이 글을 마무리해요.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "단계는 차례대로 놓여요.", facts: () => [["때를 나타내는 말", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "지금 말하는 단계.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "처음 쓴 글의 낱말들.", facts: () => [["처음 시도", M.BEFORE5.join(' ')]] },
  added5: { text: "자세한 내용은 어떤 것인지, 어디인지를 알려 줘요.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
