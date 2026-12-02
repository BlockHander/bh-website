// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: 'Chapter 3', title: 'Sight words and fluency', sub: 'words you know by heart, and reading smoothly',
    body: `
      <p class="lede">Some words come again and again.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} and ${q(M.CARDS0[4])} are in almost every book.</p>
      <p>Learn them by heart. Then you can read them at a glance, without sounding them out.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: 'Word cards',
  },
  {
    kicker: '3.1 · Kindergarten', title: 'Sight words', sub: 'spot them fast',
    body: `
      <p class="lede">${q(M.TARGET1)} is the word we see most.</p>
      <p>Look at this sentence: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} is in it ${M.COUNT1} times. The first one starts with a capital T. It is still the same word.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Finding ${q(M.TARGET1)}`,
  },
  {
    kicker: '3.2 · Grades 1 and 2', title: 'Tricky words', sub: 'learn one part by heart',
    body: `
      <p class="lede">Most words say what their letters say. A few have a tricky part.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>In <b>${h.w}</b>, the ${h.pieces[h.odd]} says /${h.says}/.</li>`).join('')}</ul>
      <p>Sound out the rest of the word. Learn the red part by heart.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: 'Tricky parts',
  },
  {
    kicker: '3.3 · Grades 1 and 2', title: 'Reading smoothly', sub: 'words in groups',
    body: `
      <p class="lede">Good reading sounds like talking.</p>
      <p>Do not stop after every word. Read words that go together as one group.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>That is ${M.PHR3.length} groups, not ${M.PHR3.flat().length} stops.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: 'Words in groups',
  },
  {
    kicker: '3.4 · Grades 1 and 2', title: 'Reading with feeling', sub: 'the end mark tells your voice',
    body: `
      <p class="lede">Look at the mark at the end. It tells your voice what to do.</p>
      <ul class="rules">
        <li>A <b>period</b> (.): your voice goes down and stops.</li>
        <li>A <b>question mark</b> (?): your voice goes up.</li>
        <li>An <b>exclamation mark</b> (!): say it strongly.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: 'Three end marks',
  },
  {
    kicker: '3.5 · Grades 1 and 2', title: 'Check and fix', sub: 'does it make sense?',
    body: `
      <p class="lede">Good readers check. Does it make sense?</p>
      <p>Here a reader says “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” That does not make sense.</p>
      <p>So the reader stops, looks at the word again, and rereads: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: 'Rereading to fix a word',
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: 'Words to know by heart.', facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: 'The word being read now.', facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: 'A sentence with sight words in it.', facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: 'The word we are reading now.', facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Each ${q(M.TARGET1)} we found.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: the ${h.pieces[h.odd]} is the tricky part.`, facts: () => [['sounds', `${h.pieces.length}`], ['tricky part', `${h.pieces[h.odd]} says /${h.says}/`]] }]]),
  words3: { text: 'The words of the sentence.', facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: 'A group of words read together.', facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [['end mark', t.end]] }],
    [`voice4${r}`, { text: `The voice ${t.voice}.`, facts: () => [['end mark', t.end]] }]]),
  sent5: { text: 'The sentence to read.', facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} does not make sense. ${q(M.RIGHT5)} does.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: 'Where the reader is.', facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
