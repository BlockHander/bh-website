// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Reading to learn', sub: 'books that give facts',
    body: `
      <p class="lede">Some books tell stories. Other books teach <b>facts</b> about real things.</p>
      ${text}
      <p>This chapter shows how to learn from a book like this.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: 'Books that teach',
  },
  {
    kicker: '5.1 · Kindergarten to grade 2', title: 'Ask and answer', sub: 'who, what, when, where',
    body: `
      <p class="lede">Ask questions as you read. Then find the answers in the words.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: 'Questions and answers',
  },
  {
    kicker: '5.2 · Kindergarten and grade 1', title: 'The main topic', sub: 'and the key details',
    body: `
      <p class="lede">The <b>main topic</b> is what a text is mostly about.</p>
      <p>Here the main topic is <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p>The <b>key details</b> are facts that tell more about the topic:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: 'A topic and its details',
  },
  {
    kicker: '5.3 · Grades 1 and 2', title: 'Parts of a page', sub: 'text features',
    body: `
      <p class="lede">Books that teach have parts that help you.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li>The <b>${n}</b> ${d}.</li>`).join('')}</ul>
      <p>Look at these parts before you read.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: 'Heading, picture, caption, bold word',
  },
  {
    kicker: '5.4 · Grades 1 and 2', title: 'Pictures that teach', sub: 'a diagram',
    body: `
      <p class="lede">A <b>diagram</b> is a picture with labels. It can show what words alone cannot.</p>
      <p>This diagram shows how a frog grows: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>The arrows show the order. They go round in a circle, because a frog lays eggs again.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: 'The life cycle of a frog',
  },
  {
    kicker: '5.5 · Grade 2', title: 'Steps in order', sub: 'first, next, then, last',
    body: `
      <p class="lede">Some texts tell how to do something. The steps go in order.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Words like first, next, then and last show the order.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: 'Planting a seed',
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: 'Books that teach facts.', facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `The book we read: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: 'One sentence from the book.', facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: 'Questions to ask as you read.', facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: 'The words that answer the question.', facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: 'What the text is mostly about.', facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: 'Facts about the topic.', facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: 'Each detail tells about the topic.', facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: 'A page from a book that teaches.', facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: 'The heading tells what the page is about.', facts: () => [['heading', M.HEADING]] },
  picture3: { text: 'The picture shows a tadpole.', facts: () => [['shows', 'a tadpole']] },
  caption3: { text: 'The caption tells about the picture.', facts: () => [['caption', M.CAPTION3]] },
  print3: { text: 'The words of the page.', facts: () => [['lines', '4']] },
  bold3: { text: 'A bold word is important.', facts: () => [['word', M.BOLD3]] },
  now3: { text: 'The part of the page we are looking at.', facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `The ${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: 'The arrows show the order.', facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: 'The stage we are looking at.', facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: 'The step we are on.', facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
