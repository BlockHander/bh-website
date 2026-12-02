// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "3장", title: "자주 쓰는 낱말과 유창하게 읽기", sub: "외워서 아는 낱말, 그리고 매끄럽게 읽기",
    body: `
      <p class="lede">어떤 낱말은 자꾸자꾸 나와요.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')}와(과) ${q(M.CARDS0[4])} 같은 낱말은 거의 모든 책에 나와요.</p>
      <p>이런 낱말은 외워 두세요. 그러면 소리를 하나하나 내지 않고 한눈에 읽을 수 있어요.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "낱말 카드",
  },
  {
    kicker: "3.1 · 유치원", title: "자주 보는 낱말", sub: "빨리 알아보기",
    body: `
      <p class="lede">${q(M.TARGET1)}은(는) 우리가 가장 많이 보는 낱말이에요.</p>
      <p>이 문장을 보세요. <b>${M.WORDS1.join(' ')}</b></p>
      <p>이 문장에 ${q(M.TARGET1)}이(가) ${M.COUNT1}번 들어 있어요. 첫 번째 것은 큰 글자(대문자) T로 시작해요. 그래도 같은 낱말이에요.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `${q(M.TARGET1)} 찾기`,
  },
  {
    kicker: "3.2 · 1–2학년", title: "까다로운 낱말", sub: "한 부분은 외워 두기",
    body: `
      <p class="lede">대부분의 낱말은 글자가 말하는 대로 읽어요. 몇몇 낱말에는 까다로운 부분이 있어요.</p>
      <ul class="rules">${M.HEART2.map(h => `<li><b>${h.w}</b>에서 ${h.pieces[h.odd]}은(는) /${h.says}/ 소리가 나요.</li>`).join('')}</ul>
      <p>낱말의 나머지는 소리 내어 읽어요. 빨간 부분은 외워 두세요.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "까다로운 부분",
  },
  {
    kicker: "3.3 · 1–2학년", title: "매끄럽게 읽기", sub: "낱말을 묶음으로",
    body: `
      <p class="lede">잘 읽는 소리는 말하는 소리와 같아요.</p>
      <p>낱말마다 멈추지 마세요. 함께 어울리는 낱말은 한 묶음으로 읽어요.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>${M.PHR3.flat().length}번 멈추는 것이 아니라 ${M.PHR3.length}묶음으로 읽는 거예요.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "낱말 묶음",
  },
  {
    kicker: "3.4 · 1–2학년", title: "느낌을 살려 읽기", sub: "끝 부호가 목소리에게 알려 줘요",
    body: `
      <p class="lede">끝에 있는 부호를 보세요. 목소리가 무엇을 해야 하는지 알려 줘요.</p>
      <ul class="rules">
        <li><b>마침표</b>(.): 목소리가 내려가며 멈춰요.</li>
        <li><b>물음표</b>(?): 목소리가 올라가요.</li>
        <li><b>느낌표</b>(!): 힘차게 말해요.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "끝 부호 세 가지",
  },
  {
    kicker: "3.5 · 1–2학년", title: "확인하고 고치기", sub: "말이 되나요?",
    body: `
      <p class="lede">잘 읽는 사람은 확인해요. 말이 되나요?</p>
      <p>여기서 한 독자가 “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.”라고 읽어요. 말이 되지 않아요.</p>
      <p>그래서 독자는 멈추고, 낱말을 다시 보고, 다시 읽어요. <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "다시 읽어서 낱말 고치기",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "외워서 알아야 할 낱말입니다.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "지금 읽고 있는 낱말입니다.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "자주 보는 낱말이 들어 있는 문장입니다.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "지금 읽고 있는 낱말입니다.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `찾은 ${q(M.TARGET1)} 하나하나입니다.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]}이(가) 까다로운 부분이에요.`, facts: () => [['sounds', `${h.pieces.length}`], ["까다로운 부분", `${h.pieces[h.odd]}은(는) /${h.says}/ 소리가 나요`]] }]]),
  words3: { text: "문장 속의 낱말들입니다.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "함께 읽는 낱말 묶음입니다.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["끝 부호", t.end]] }],
    [`voice4${r}`, { text: `목소리가 ${t.voice}.`, facts: () => [["끝 부호", t.end]] }]]),
  sent5: { text: "읽을 문장입니다.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)}은(는) 말이 되지 않아요. ${q(M.RIGHT5)}은(는) 말이 돼요.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "독자가 있는 곳입니다.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
