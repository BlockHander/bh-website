// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "1장", title: "글자와 소리", sub: "알파벳, 글자, 낱말 속의 소리",
    body: `
      <p class="lede">알파벳에는 글자가 ${M.ABC.length}개 있어요.</p>
      <p>글자마다 <b>이름</b>이 있어요. 글자는 <b>소리</b>도 나타내요. 소리를 모으면 낱말이 돼요.</p>
      <p>빨간 타일과 함께 글자를 말해 보세요: a, b, c, 끝으로 z까지.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "알파벳",
  },
  {
    kicker: "1.1 · 유치원", title: "페이지를 읽는 방법", sub: "왼쪽에서 오른쪽으로, 위에서 아래로",
    body: `
      <p class="lede">우리는 <b>왼쪽에서 오른쪽으로</b> 읽어요.</p>
      <p>줄이 끝나면 다음 줄로 <b>내려가요</b>. 그리고 다시 왼쪽에서 시작해요.</p>
      <p>낱말과 낱말 사이에는 <b>띄어쓰기</b>가 있어요. 이 페이지에는 ${M.LINES1.length}줄과 낱말 ${M.WORDS1}개가 있어요.</p>
      <p>빨간 줄은 지금 읽는 낱말을 보여 줘요.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "페이지 읽기",
  },
  {
    kicker: "1.2 · 유치원", title: "큰 글자와 작은 글자", sub: "대문자와 소문자",
    body: `
      <p class="lede">글자마다 두 가지 모양이 있어요. <b>대문자</b>와 <b>소문자</b>예요.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))}은(는) 짝이에요. 짝마다 이름과 소리가 같아요.</p>
      <p>소문자가 대문자 아래로 움직이는 것을 보세요.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "대문자와 소문자 짝 맞추기",
  },
  {
    kicker: "1.3 · 유치원", title: "운이 맞는 낱말", sub: "끝소리가 같아요",
    body: `
      <p class="lede">끝소리가 같으면 낱말이 <b>운이 맞아요</b>.</p>
      <p>파란 타일은 -at이라고 말해요. 이 타일은 그대로예요. 첫 글자만 바뀌어요.</p>
      <p>${list(M.RHYMES3)}: 모두 운이 맞아요.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "-at으로 끝나는 낱말",
  },
  {
    kicker: "1.4 · 유치원", title: "부분마다 박수 치기", sub: 'syllables',
    body: `
      <p class="lede">어떤 낱말은 부분이 하나예요. 어떤 낱말은 더 많아요. 그 부분을 <b>음절</b>이라고 해요.</p>
      <p>부분마다 한 번씩 박수를 치세요.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "음절에 맞춰 박수 치기",
  },
  {
    kicker: "1.5 · 유치원과 1학년", title: "낱말 속의 소리", sub: "소리마다 칩 하나",
    body: `
      <p class="lede">낱말을 천천히 말해 보세요. 소리를 하나씩 들어 보세요.</p>
      <p>들리는 소리마다 칩을 하나씩 상자에 밀어 넣으세요.</p>
      <p><b>${M.WORDS5[0].w}</b>에는 소리가 ${M.WORDS5[0].sounds.length}개 있어요: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b>에는 소리가 ${M.WORDS5[1].sounds.length}개 있어요: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "소리 상자",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "알파벳 26글자를 차례대로.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "지금 말하는 글자.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "낱말이 세 줄 있는 페이지.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "지금 읽고 있는 낱말입니다.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "위쪽 줄의 대문자.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "대문자 쪽으로 올라가는 소문자.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "대문자와 그 소문자.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "끝소리 -at은 그대로예요.", facts: () => [['ending', '-at']] },
  onset3: { text: "첫 글자가 낱말을 바꿔요.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "이 낱말들은 모두 운이 맞아요.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: 소리마다 글자 하나.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "소리마다 칩이 하나씩이에요.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: 소리마다 글자 하나.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "소리마다 칩이 하나씩이에요.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
