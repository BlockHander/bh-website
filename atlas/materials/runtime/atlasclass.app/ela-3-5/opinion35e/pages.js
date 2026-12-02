// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The sample essay comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const essay = t => `<p style="font: italic 16px/1.5 var(--serif); color: var(--strong); padding-left: 14px; border-left: 2px solid var(--red)">${t}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 5', title: 'Opinion writing', sub: 'an opinion, reasons and facts',
    body: `
      <p class="lede">In an <b>opinion</b> piece you tell what you think and try to get readers to agree. Good opinion writing is built like a building.</p>
      ${essay(M.OPINION)}
      <p>In the figure, facts go down first, reasons stand on the facts, and the opinion rests on top. Take away the facts, and the whole thing wobbles.</p>`,
    cam: cam('pillars', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'plOpinion', look: {}, scene: 'pillars',
    fig: 'An opinion, built on reasons',
  },
  {
    kicker: '5.1 · Grades 3–4', title: 'Fact or opinion', sub: 'what can be checked, and what someone thinks',
    body: `
      <p class="lede">A <b>fact</b> can be proved true or false. An <b>opinion</b> is what someone thinks or feels. People can disagree about it.</p>
      ${rows(['statement', 'fact or opinion'], M.SORT)}
      <p>Words like <i>${M.OPINION_WORDS.join('</i>, <i>')}</i> often signal an opinion.</p>
      <p>An opinion piece opens with an <b>opinion statement</b>: one clear sentence telling what you think. “${M.OPINION}”</p>`,
    cam: cam('sort', 11, { az: 6, el: 6, dy: 0.2 }), lit: 'srStatements', look: {}, scene: 'sort',
    fig: 'Facts and opinions, sorted',
  },
  {
    kicker: '5.2 · Grades 3–5', title: 'Reasons and facts', sub: 'why you think so, and how you know',
    body: `
      <p class="lede">A <b>reason</b> tells <i>why</i> you hold your opinion. Each reason needs <b>facts and details</b> to back it up.</p>
      ${rows(['reason', 'facts and details'], M.REASONS.map(r => [r.reason, r.fact]))}
      <p>Two or three strong reasons are better than many weak ones. Put them in a sensible order, such as saving the strongest for last.</p>
      <p>Facts can come from books, articles, interviews or what you have measured yourself. (The numbers here are for a made-up school.)</p>`,
    cam: cam('pillars', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'plFacts', look: {}, scene: 'pillars',
    fig: 'Facts under reasons',
  },
  {
    kicker: '5.3 · Grades 3–4', title: 'Introduction, body and conclusion', sub: 'the shape of an opinion essay',
    body: `
      <p class="lede">An opinion essay has a beginning, a middle and an end.</p>
      ${rows(['part', 'what it does'], M.PARTS)}
      <p>The <b>introduction</b> grabs the reader with a hook, then states the opinion:</p>
      ${essay(`${M.HOOK} ${M.OPINION}`)}
      <p>Each <b>body</b> paragraph gives one reason with its facts. The <b>conclusion</b> restates the opinion in new words:</p>
      ${essay(M.CONCLUSION)}`,
    cam: cam('stack', 11, { az: -6, el: 4, dx: 1.6 }), lit: 'skParts', look: {}, scene: 'stack',
    fig: 'The parts, in order',
  },
  {
    kicker: '5.4 · Grades 3–5', title: 'Linking words', sub: 'joining an opinion to its reasons',
    body: `
      <p class="lede"><b>Linking words</b> join your opinion, reasons and examples, so the reader can follow your thinking.</p>
      ${essay('Our school should start a recycling club <b>because</b> it would cut our trash. <b>For example</b>, the cafeteria fills six bags a day.')}
      ${rows(['linking words', 'job'], M.LINKS.map(([w, j]) => [w, j]))}
      <p>Grade 3 writers use <i>because</i>, <i>therefore</i>, <i>since</i> and <i>for example</i>. Grade 4 adds <i>for instance</i>, <i>in order to</i> and <i>in addition</i>; grade 5, <i>consequently</i> and <i>specifically</i>.</p>`,
    cam: cam('links', 20, { az: 6, el: 6, dy: 0.6 }), lit: 'lkWords', look: {}, scene: 'links',
    fig: 'Linking words joining ideas',
  },
  {
    kicker: '5.5 · Grades 3–5', title: 'Revising and editing', sub: 'making a draft better',
    body: `
      <p class="lede">A first draft is a start. <b>Revising</b> makes the ideas clearer and stronger. <b>Editing</b> fixes mistakes.</p>
      <p>Revise by asking: Is my opinion clear? Does every reason have a fact? Did I use vague words like <i>good</i>, <i>stuff</i> and <i>fun</i>?</p>
      ${rows(['draft', 'revised'], M.DRAFT.map((d, i) => [d, M.REVISED[i]]).slice(1))}
      <p>Then edit with <b>CUPS</b>:</p>
      ${rows(['', 'check'], M.CUPS)}
      <p>Read your work out loud, or trade with a partner. Mistakes are easier to hear than to see.</p>`,
    cam: cam('revise', 11, { az: -6, el: 4 }), lit: 'rvLines', look: {}, scene: 'revise',
    fig: 'Weak sentences swapped for strong ones',
  },
];

export const PLATES = {
  plFacts: { text: 'Facts and details: the footings.', facts: () => M.REASONS.map((r, i) => [`fact ${i + 1}`, r.fact]) },
  plReasons: { text: 'The reasons, each on its facts.', facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  plOpinion: { text: 'The opinion, resting on the reasons.', facts: () => [['opinion', M.OPINION]] },
  srBins: { text: 'A fact can be checked; an opinion is what someone thinks.', facts: () => [['facts', String(M.SORT.filter(s => s[1] === 'fact').length)], ['opinions', String(M.SORT.filter(s => s[1] === 'opinion').length)]] },
  srStatements: { text: 'Each statement drops into its bin.', facts: () => M.SORT.map(([t, k]) => [k, t]) },
  skParts: { text: 'An opinion essay, part by part.', facts: () => M.PARTS },
  lkIdeas: { text: 'The ideas the linking words join.', facts: () => [['opinion', M.LINKED[0]], ['reason', M.LINKED[2]], ['example', M.LINKED[4]]] },
  lkWords: { text: 'Linking words.', facts: () => [['because', 'gives a reason'], ['for example', 'gives an example']] },
  rvPage: { text: 'The first draft.', facts: () => M.DRAFT.map((d, i) => [`line ${i + 1}`, d]) },
  rvLines: { text: 'The revised sentences: specific, with facts.', facts: () => M.REVISED.slice(1).map((d, i) => [`line ${i + 2}`, d]) },
};
