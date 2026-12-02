// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Phonics', sub: 'sounding out words',
    body: `
      <p class="lede">To read a new word, say the sound of each letter.</p>
      <p>Then push the sounds together. This is called <b>blending</b>.</p>
      <p>${M.BLEND0.join(', ')}. Say them faster and faster: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: 'Blending c, a, t',
  },
  {
    kicker: '2.1 · Kindergarten', title: 'Short vowels', sub: 'a, e, i, o, u',
    body: `
      <p class="lede">${list(M.VOWELS)} are the <b>vowels</b>. The other letters are consonants.</p>
      <p>Here the first letter is ${M.FRAME1[0]} and the last is ${M.FRAME1[1]}. Only the middle vowel changes.</p>
      <p>Each new vowel makes a new word: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: 'One frame, five vowels',
  },
  {
    kicker: '2.2 · Grade 1', title: 'Two letters, one sound', sub: 'sh, ch, ck',
    body: `
      <p class="lede">Sometimes two letters make <b>one sound</b>.</p>
      <p><b>sh</b> in ship, <b>ch</b> in chin and <b>ck</b> in duck each make one sound.</p>
      <p>So ${M.DIG2[0].w} has ${M.DIG2[0].w.length} letters but only ${M.DIG2[0].pieces.length} sounds. Count the chips, not the letters.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: 'Two letters in one box',
  },
  {
    kicker: '2.3 · Grade 1', title: 'The silent e', sub: 'cap and cape',
    body: `
      <p class="lede">Add an <b>e</b> to the end of ${M.PAIRS3[0][0]}, and it says <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>You do not hear the e. But it makes the vowel before it say its own <b>name</b>. That is a <b>long vowel</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: 'An e at the end',
  },
  {
    kicker: '2.4 · Grades 1 and 2', title: 'Vowel teams', sub: 'two vowels, one long sound',
    body: `
      <p class="lede">Two vowels can work as a <b>team</b>.</p>
      <p>Together they make one long vowel sound.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> in ${t.w} says long ${t.says}</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: 'Vowel teams',
  },
  {
    kicker: '2.5 · Grades 1 and 2', title: 'Long words in parts', sub: 'one vowel sound in each part',
    body: `
      <p class="lede">A long word is easier in parts.</p>
      <p>Each part has a <b>vowel</b>. When two consonants stand in the middle, split the word between them.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Read each part, then put them together.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: 'Splitting long words',
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: 'Say each sound by itself.', facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: 'The sounds, blended into a word.', facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: 'These two letters stay the same.', facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: 'The short vowel in the middle.', facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: 'The five vowels.', facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: 'One frame, five words.', facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: two letters make one sound.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: 'One chip for each sound.', facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} has a short vowel. ${b} has a long one.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: 'The e is silent. It makes the vowel say its name.', facts: () => [['vowel', a[1]], ['says', `its name, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} is a vowel team.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: a vowel in each part.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
