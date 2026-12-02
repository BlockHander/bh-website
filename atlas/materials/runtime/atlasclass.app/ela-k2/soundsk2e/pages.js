// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Letters and sounds', sub: 'the alphabet, print, and the sounds in words',
    body: `
      <p class="lede">There are ${M.ABC.length} letters in the alphabet.</p>
      <p>Each letter has a <b>name</b>. Each letter also stands for a <b>sound</b>. We put the sounds together to make words.</p>
      <p>Say the letters with the red tile: a, b, c, all the way to z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: 'The alphabet',
  },
  {
    kicker: '1.1 · Kindergarten', title: 'How we read a page', sub: 'left to right, top to bottom',
    body: `
      <p class="lede">We read from <b>left to right</b>.</p>
      <p>At the end of a line, we go <b>down</b> to the next line. Then we start at the left again.</p>
      <p>A <b>space</b> comes between two words. This page has ${M.LINES1.length} lines and ${M.WORDS1} words.</p>
      <p>The red line shows the word we are on.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: 'Reading a page',
  },
  {
    kicker: '1.2 · Kindergarten', title: 'Big and small letters', sub: 'capital letters and small letters',
    body: `
      <p class="lede">Each letter has two forms: a <b>capital</b> letter and a <b>small</b> letter.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} are pairs. Each pair has the same name and the same sound.</p>
      <p>Watch each small letter move under its capital.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: 'Matching capital and small letters',
  },
  {
    kicker: '1.3 · Kindergarten', title: 'Rhyming words', sub: 'the same ending sounds',
    body: `
      <p class="lede">Words <b>rhyme</b> when they end with the same sounds.</p>
      <p>The blue tiles say -at. They stay. Only the first letter changes.</p>
      <p>${list(M.RHYMES3)}: they all rhyme.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: 'Words that end in -at',
  },
  {
    kicker: '1.4 · Kindergarten', title: 'Clap the parts', sub: 'syllables',
    body: `
      <p class="lede">Some words have one part. Some have more. The parts are called <b>syllables</b>.</p>
      <p>Clap once for each part.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: 'Clapping syllables',
  },
  {
    kicker: '1.5 · Kindergarten and grade 1', title: 'The sounds in a word', sub: 'one chip for each sound',
    body: `
      <p class="lede">Say a word slowly. Listen for each sound.</p>
      <p>Push one chip into a box for each sound you hear.</p>
      <p><b>${M.WORDS5[0].w}</b> has ${M.WORDS5[0].sounds.length} sounds: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> has ${M.WORDS5[1].sounds.length} sounds: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: 'Sound boxes',
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: 'The 26 letters of the alphabet, in order.', facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: 'The letter we are saying now.', facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: 'A page with three lines of words.', facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: 'The word we are reading now.', facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: 'Capital letters, in the top row.', facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: 'Small letters, moving up to their capitals.', facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: 'A capital and its small letter.', facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: 'The ending -at stays the same.', facts: () => [['ending', '-at']] },
  onset3: { text: 'The first letter changes the word.', facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: 'All these words rhyme.', facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: one letter for each sound.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: 'One chip for each sound.', facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: one letter for each sound.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: 'One chip for each sound.', facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
