// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The articles come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const text = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${[].concat(paras).map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Reading informational text', sub: 'main idea, structure, evidence and accounts',
    body: `
      <p class="lede">Informational text teaches facts about the real world: articles, textbooks, websites, how-to guides.</p>
      ${text(M.BEES.join(' '), '“The Busy Hive,” written for Atlas')}
      <p>Every good article is built around one <b>main idea</b>, held up by <b>key details</b>, like a table top on its legs. That is the figure.</p>`,
    cam: cam('table', 11, { az: -8, el: 8, dy: 0.6 }), lit: 'mnIdea', look: {}, scene: 'table',
    fig: 'A main idea on its key details',
  },
  {
    kicker: '4.1 · Grades 3–5', title: 'Main idea and key details', sub: 'what it is mostly about',
    body: `
      <p class="lede">The <b>main idea</b> is the most important point a text makes about its topic. <b>Key details</b> support it.</p>
      <p>The topic of “The Busy Hive” is honeybees. The main idea is: <b>${M.MAIN}</b></p>
      <ul class="rules">${M.KEY.map(k => `<li>${k}</li>`).join('')}</ul>
      <p>Not every detail is key. “${M.BEES[4]}” is interesting, but take it away and the main idea still stands. In the figure it drifts off.</p>
      <p>To find the main idea, ask: what do most of the sentences tell me about the topic? Check the title, the first sentence and the last.</p>`,
    cam: cam('table', 11, { az: 8, el: 6, dy: 0.6 }), lit: 'mnDetails', look: {}, scene: 'table',
    fig: 'Key details hold up the idea',
  },
  {
    kicker: '4.2 · Grades 3–4', title: 'Text features', sub: 'help beyond the words',
    body: `
      <p class="lede"><b>Text features</b> are the parts of a page that help you find and understand information.</p>
      ${rows(['feature', 'what it does'], [...M.FEATURES, ...M.MORE_FEATURES])}
      <p>Before you read, look over the features to see what the text will cover. After you read, use them to find a fact fast.</p>
      <p>Pictures, diagrams, maps and charts give information the words don’t. Read them as carefully as the sentences.</p>`,
    cam: cam('features', 10.5, { az: -6, el: 4, dx: 1.2 }), lit: 'ftFeatures', look: {}, scene: 'features',
    fig: 'The features of a page',
  },
  {
    kicker: '4.3 · Grades 4–5', title: 'Text structure', sub: 'how a text is organized',
    body: `
      <p class="lede">Writers organize information in patterns called <b>text structures</b>. <b>Signal words</b> give each one away.</p>
      ${rows(['structure', 'it shows', 'signal words'], M.STRUCT)}
      <p>“The Busy Hive” is a description: it tells facts about one topic. A recipe is a sequence. An article about why rivers flood is cause and effect.</p>
      <p>Knowing the structure helps you take notes. A sequence goes in a numbered list; a comparison goes in a Venn diagram.</p>`,
    cam: cam('structure', 17, { az: 6, el: 6, dy: 0.2 }), lit: 'srShapes', look: {}, scene: 'structure',
    fig: 'Five ways to organize',
  },
  {
    kicker: '4.4 · Grades 3–5', title: 'Cause and effect', sub: 'explaining how and why',
    body: `
      <p class="lede">A <b>cause</b> is why something happens. An <b>effect</b> is what happens. Often each effect becomes the cause of the next.</p>
      ${text('The sun heats the water in a lake, so some of it evaporates and becomes vapor. The vapor rises and cools. As a result, it condenses into tiny drops that form clouds. When the drops grow too heavy, they fall as rain.', '“Where Rain Comes From,” written for Atlas')}
      <p>The figure tips the steps over like dominoes:</p>
      <ul class="rules">${M.CHAIN.map((t, i) => `<li>${i + 1}. ${t}</li>`).join('')}</ul>
      <p>When you explain a science process or a time in history, use the words <i>because</i>, <i>so</i> and <i>as a result</i> to show what caused what.</p>`,
    cam: cam('domino', 12, { az: -10, el: 8, dy: 0.6 }), lit: 'dmChain', look: {}, scene: 'domino',
    fig: 'Each effect causes the next',
  },
  {
    kicker: '4.5 · Grades 3–5', title: 'Reasons and evidence', sub: 'how an author supports a point',
    body: `
      <p class="lede">Authors make <b>points</b>, and support them with <b>reasons</b>. Good reasons stand on <b>evidence</b>: facts, numbers, examples.</p>
      <p>Point: <b>${M.POINT}</b></p>
      ${rows(['reason', 'evidence'], M.REASONS.map(r => [r.reason, r.evidence ?? '<i>none given</i>']))}
      <p>The third reason has no evidence, so it is weak. In the figure, its pillar rocks.</p>
      <p>When you read, ask: which reasons does the author give, and what evidence backs each one up? A reason with no facts behind it is only an opinion.</p>`,
    cam: cam('support', 11.5, { az: 6, el: 6, dy: 0.4 }), lit: 'spEvidence', look: {}, scene: 'support',
    fig: 'A point on reasons and evidence',
  },
  {
    kicker: '4.6 · Grades 4–5', title: 'Firsthand and secondhand accounts', sub: 'who was there',
    body: `
      <p class="lede">A <b>firsthand account</b> is written by someone who was there. A <b>secondhand account</b> is written by someone who learned about it later.</p>
      ${text(M.FIRST, 'firsthand: a diary entry, written for Atlas')}
      ${text(M.SECOND, 'secondhand: a news article, written for Atlas')}
      ${rows(['', 'firsthand', 'secondhand'], [['uses', '<i>I</i>, <i>we</i>', '<i>he</i>, <i>she</i>, <i>they</i>'], ['gives', 'feelings and senses', 'facts, numbers, dates'], ['from', 'memory of being there', 'records, interviews, research']])}
      <p>Read both to get the whole picture. Only the girl tells you how it felt; only the reporter tells you what it cost. Putting two texts together lets you write or speak about a topic with more knowledge.</p>`,
    cam: cam('accounts', 11, { az: 8, el: 8, dx: 1, dy: 0.4 }), lit: 'acFirst', look: {}, scene: 'accounts',
    fig: 'One who was there, one who was not',
  },
];

export const PLATES = {
  mnIdea: { text: 'The main idea: what the whole text is mostly about.', facts: () => [['main idea', M.MAIN]] },
  mnDetails: { text: 'The key details that hold the main idea up.', facts: () => M.KEY.map((k, i) => [`detail ${i + 1}`, k]) },
  mnExtra: { text: 'Interesting, but the main idea stands without it.', facts: () => [['detail', M.EXTRA]] },
  ftPage: { text: 'A page of an article: the lines are its text.', facts: () => [['features', String(M.FEATURES.length)]] },
  ftFeatures: { text: 'The features of the page, lit one at a time.', facts: s => [['feature', M.FEATURES[M.feat2(s.c)][0]], ['does', M.FEATURES[M.feat2(s.c)][1]]] },
  srShapes: { text: 'Five structures, each a shape: description, sequence, compare and contrast, cause and effect, problem and solution.', facts: s => [['structure', M.STRUCT[M.struct3(s.c)][0]], ['signal words', M.STRUCT[M.struct3(s.c)][2]]] },
  dmChain: { text: 'Each domino is a step; each fall causes the next.', facts: () => M.CHAIN.map((t, i) => [`step ${i + 1}`, t]) },
  spPoint: { text: 'The author’s point.', facts: () => [['point', M.POINT]] },
  spReasons: { text: 'The reasons that support the point.', facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.reason]) },
  spEvidence: { text: 'The facts under the reasons.', facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ?? 'no evidence']) },
  acEvent: { text: 'What happened: the bridge opened.', facts: () => [['event', 'the Riverside Bridge opens']] },
  acFirst: { text: 'The witness: she was there.', facts: () => [['account', 'firsthand'], ['writer', M.ACCOUNTS.first]] },
  acSecond: { text: 'The reporter: learned about it later.', facts: () => [['account', 'secondhand'], ['writer', M.ACCOUNTS.second]] },
};
