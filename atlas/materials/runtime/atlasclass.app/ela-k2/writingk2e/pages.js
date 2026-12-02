// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: 'Chapter 6', title: 'Writing', sub: 'opinions, facts and stories',
    body: `
      <p class="lede">Writers put their ideas into sentences.</p>
      <p>Each sentence starts with a <b>capital letter</b>. It ends with a <b>period</b>, a question mark or an exclamation mark.</p>
      <p>We write to tell what we think, to teach facts, and to tell stories.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: 'A page of writing',
  },
  {
    kicker: '6.1 · Kindergarten and grade 1', title: 'What I think', sub: 'opinion writing',
    body: `
      <p class="lede">An <b>opinion</b> is what you think or like.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Say your opinion. Give reasons. Then end it.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: 'An opinion and its reasons',
  },
  {
    kicker: '6.2 · Grade 2', title: 'Linking words', sub: 'because, and, also',
    body: `
      <p class="lede"><b>Linking words</b> join your ideas.</p>
      <p><b>Because</b> joins an opinion to its reason: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> adds one more reason: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: 'Joining ideas',
  },
  {
    kicker: '6.3 · Kindergarten to grade 2', title: 'Writing to teach', sub: 'a topic and facts',
    body: `
      <p class="lede">Some writing teaches. It tells <b>facts</b> about a <b>topic</b>.</p>
      <p>Name the topic first. Then give facts about it. End with a closing sentence.</p>
      <p>Here the topic is ${M.TOPIC3.toLowerCase()}. There are ${M.INFO3.filter(([r]) => r === 'fact').length} facts.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: 'A topic and its facts',
  },
  {
    kicker: '6.4 · Kindergarten to grade 2', title: 'Telling a story', sub: 'first, next, then, last',
    body: `
      <p class="lede">A story tells what happened, <b>in order</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Time words like first, next, then and last show the order.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: 'A story in four steps',
  },
  {
    kicker: '6.5 · Grades 1 and 2', title: 'Make it better', sub: 'add details',
    body: `
      <p class="lede">Good writers read their work again and make it better.</p>
      <p>The first try: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>What kind of dog? Where? Add details: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} words became ${M.AFTER5.length}. Now a reader can picture it.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: 'Adding details',
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: 'A page of sentences.', facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: 'The first sentence on the page.', facts: () => [['starts with', 'a capital'], ['ends with', 'a period']] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [['linking word', w]] }], [`link2${r}`, { text: `“${w}” joins the two parts.`, facts: () => [['word', w]] }]]),
  topic3: { text: `The topic is ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: 'A topic sentence, then facts.', facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: 'The ending closes the piece.', facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: 'The steps go in order.', facts: () => [['time words', M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: 'The step we are telling.', facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: 'The words of the first try.', facts: () => [['first try', M.BEFORE5.join(' ')]] },
  added5: { text: 'Details tell what kind and where.', facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
