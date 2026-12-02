// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "2장", title: "소리와 글자 읽기", sub: "낱말 소리 내어 읽기",
    body: `
      <p class="lede">새 낱말을 읽으려면 글자마다 소리를 내 보세요.</p>
      <p>그다음 소리들을 한데 붙여요. 이것을 <b>소리 합치기</b>(blending)라고 해요.</p>
      <p>${M.BLEND0.join(', ')}. 점점 더 빨리 말해 보세요. <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "c, a, t 소리 합치기",
  },
  {
    kicker: "2.1 · 유치원", title: "짧은 모음", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)}은(는) <b>모음</b>이에요. 나머지 글자는 자음이에요.</p>
      <p>여기서 첫 글자는 ${M.FRAME1[0]}이고 마지막 글자는 ${M.FRAME1[1]}예요. 가운데 모음만 바뀌어요.</p>
      <p>모음이 새로 바뀔 때마다 새 낱말이 되어요. ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "틀 하나, 모음 다섯",
  },
  {
    kicker: "2.2 · 1학년", title: "글자 두 개, 소리 하나", sub: "sh, ch, ck",
    body: `
      <p class="lede">가끔 글자 두 개가 <b>한 소리</b>를 내요.</p>
      <p>ship의 <b>sh</b>, chin의 <b>ch</b>, duck의 <b>ck</b>는 각각 한 소리를 내요.</p>
      <p>그래서 ${M.DIG2[0].w}은(는) 글자가 ${M.DIG2[0].w.length}개지만 소리는 ${M.DIG2[0].pieces.length}개뿐이에요. 글자가 아니라 칩을 세어 보세요.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "한 상자에 글자 두 개",
  },
  {
    kicker: "2.3 · 1학년", title: "소리 나지 않는 e", sub: "cap and cape",
    body: `
      <p class="lede">${M.PAIRS3[0][0]} 끝에 <b>e</b>를 붙이면 <b>${M.PAIRS3[0][1]}</b>(이)라고 읽어요.</p>
      <p>e는 소리가 들리지 않아요. 하지만 앞에 있는 모음이 자기 <b>이름</b> 소리를 내게 해요. 이것이 <b>긴 모음</b>이에요.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "끝에 붙은 e",
  },
  {
    kicker: "2.4 · 1–2학년", title: "모음 팀", sub: "모음 두 개, 긴 소리 하나",
    body: `
      <p class="lede">모음 두 개가 <b>한 팀</b>으로 일할 수 있어요.</p>
      <p>함께 있으면 긴 모음 소리 하나를 내요.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li>${t.w}의 <b>${t.team}</b>은(는) 긴 ${t.says} 소리가 나요</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "모음 팀",
  },
  {
    kicker: "2.5 · 1–2학년", title: "부분으로 나눈 긴 낱말", sub: "부분마다 모음 소리가 하나씩",
    body: `
      <p class="lede">긴 낱말은 부분으로 나누면 더 쉬워요.</p>
      <p>각 부분에는 <b>모음</b>이 하나씩 있어요. 가운데에 자음 두 개가 서 있으면 그 사이에서 낱말을 나눠요.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. 부분마다 읽고, 그다음 합쳐요.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "긴 낱말 나누기",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "소리를 하나씩 따로 말해요.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "소리들이 합쳐져 낱말이 돼요.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "이 두 글자는 그대로예요.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "가운데에 있는 짧은 모음이에요.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "모음 다섯 개예요.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "틀 하나, 낱말 다섯 개예요.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: 글자 두 개가 한 소리를 내요.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "소리마다 칩이 하나씩이에요.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a}에는 짧은 모음이, ${b}에는 긴 모음이 있어요.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "e는 소리 나지 않아요. 앞의 모음이 자기 이름 소리를 내게 해요.", facts: () => [['vowel', a[1]], ['says', `자기 이름, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team}은(는) 모음 팀이에요.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: 부분마다 모음이 하나씩 있어요.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
