// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every age, day and event comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [G, P, C] = M.FAMILY0;

export const PAGES = [
  {
    kicker: 'Chapter 2', title: 'Families then and now', sub: 'past, present and timelines',
    body: `
      <p class="lede">Every family has a story. Some of it happened long ago.</p>
      <p>Meet one family. ${G[0]} is ${G[1]}. ${P[0]} is ${P[1]}. ${C[0]}? I am ${C[1]}.</p>
      <p>${G[0]} was a child long before Mom was born. She remembers how life was then.</p>`,
    cam: cam('open', 23, { dy: 0.9 }), lit: 'me0', look: {}, scene: 'open',
    fig: 'Three people, one family',
  },
  {
    kicker: '2.1', title: 'Generations', sub: 'grandparents, parents, children',
    body: `
      <p class="lede">A <b>generation</b> is everyone in a family born around the same time.</p>
      <ul class="rules">${M.GEN1.map(([g]) => `<li>${g}</li>`).join('')}</ul>
      <p>The oldest generation came first. My grandparents are my parents’ parents. I come last, so far.</p>
      <p>Families are all different. Some are big. Some are small. Some live with grandparents, and some do not.</p>`,
    cam: cam('tree', 32, { dy: 0.9 }), lit: 'gen1c', look: {}, scene: 'tree',
    fig: 'A family tree',
  },
  {
    kicker: '2.2', title: 'Past, present, future', sub: 'yesterday, today, tomorrow',
    body: `
      <p class="lede">Time goes one way: from the past, to now, to the future.</p>
      <ul class="rules">
        <li>The <b>past</b> already happened. Yesterday is in the past.</li>
        <li>The <b>present</b> is now. Today is the present.</li>
        <li>The <b>future</b> has not happened yet. Tomorrow is in the future.</li>
      </ul>
      <p>A week has ${M.DAYS2.length} days. Watch today move. The days behind it turn into the past.</p>`,
    cam: cam('week', 31, { dy: 0.4 }), lit: 'today2', look: {}, scene: 'week',
    fig: 'One week, one day at a time',
  },
  {
    kicker: '2.3', title: 'My timeline', sub: 'things in the order they happened',
    body: `
      <p class="lede">A <b>timeline</b> puts things in order, first to last.</p>
      <p>This is one child’s timeline, from birth to age ${M.AGE3}:</p>
      <ul class="rules">${M.EVENTS3.map(([a, t]) => `<li><b>${a === 0 ? 'At birth' : `Age ${a}`}:</b> ${t}.</li>`).join('')}</ul>
      <p>Things on the left happened first.</p>`,
    cam: cam('line', 31, { dy: 0 }), lit: 'now3', look: {}, scene: 'line',
    fig: `Birth to age ${M.AGE3}`,
  },
  {
    kicker: '2.4', title: 'Then and now', sub: 'how everyday life has changed',
    body: `
      <p class="lede">Long ago, people needed the same things we need. They did them in other ways.</p>
      <table class="data"><tr><th>to have</th><th>long ago</th><th>today</th></tr>${M.PAIRS4.map(([w, t, n]) => `<tr><td>${w}</td><td>${t}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Some things change. Some things stay the same: families still eat together and tell stories.</p>`,
    cam: cam('then', 30, { dy: 0.6 }), lit: 'link4', look: {}, scene: 'then',
    fig: 'Long ago and today',
  },
  {
    kicker: '2.5', title: 'Clues from the past', sub: 'how we find out about long ago',
    body: `
      <p class="lede">We learn about the past from <b>clues</b>.</p>
      <ul class="rules">${M.CLUES5.map(([k, what]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}</b> ${what}.</li>`).join('')}</ul>
      <p>Look closely. Ask: Who made it? When? What does it tell me?</p>`,
    cam: cam('clues', 23, { dy: 0.5, el: 14 }), lit: 'glass5', look: {}, scene: 'clues',
    fig: 'Four clues',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  grandma0: { text: 'The oldest person in this family.', facts: () => [['age', `${G[1]}`]] },
  mom0: { text: 'Grandma’s daughter, and my mom.', facts: () => [['age', `${P[1]}`]] },
  me0: { text: 'The youngest: me.', facts: () => [['age', `${C[1]}`]] },
  gen1a: { text: 'The oldest generation.', facts: () => [['people', `${M.GEN1[0][1]}`]] },
  gen1b: { text: 'My parents’ generation.', facts: () => [['people', `${M.GEN1[1][1]}`]] },
  gen1c: { text: 'The youngest generation: me and my brother.', facts: () => [['people', `${M.GEN1[2][1]}`]] },
  links1: { text: 'Each line joins a parent to a child.', facts: s => [['generations shown', `${M.gen1(s.c)}`]] },
  week2: { text: 'A week has 7 days.', facts: s => [['past', `${M.day2(s.c)} days`], ['future', `${M.DAYS2.length - 1 - M.day2(s.c)} days`]] },
  today2: { text: 'Today is the present.', facts: s => [['today', M.DAYS2[M.day2(s.c)]]] },
  line3: { text: 'One child’s life, in order.', facts: () => [['from', 'birth'], ['to', `age ${M.AGE3}`]] },
  events3: { text: 'Each dot is something that happened.', facts: s => [['shown', `${M.seen3(s.c)} of ${M.EVENTS3.length}`]] },
  now3: { text: 'The marker shows the age so far.', facts: s => [['age', `${Math.floor(M.age3(s.c))}`]] },
  then4: { text: 'Long ago.', facts: () => M.PAIRS4.map(([w, t]) => [w, t]) },
  now4: { text: 'Today.', facts: () => M.PAIRS4.map(([w, , n]) => [w, n]) },
  link4: { text: 'The same need, then and now.', facts: s => [['need', M.PAIRS4[M.pair4(s.c)][0]]] },
  table5: { text: 'Clues help us learn about long ago.', facts: () => [['clues', `${M.CLUES5.length}`]] },
  clues5: { text: 'Each clue tells a different part of the story.', facts: () => M.CLUES5.map(([k]) => [k, 'a clue']) },
  glass5: { text: 'Look closely at each clue.', facts: s => [['looking at', M.CLUES5[M.clue5(s.c)][0]]] },
};
export const PRACTICE = {};   // the paid questions are in problems/familyk2h.mjs
