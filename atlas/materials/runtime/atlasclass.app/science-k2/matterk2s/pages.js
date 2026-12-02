// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: 'Chapter 7', title: 'Materials', sub: 'what things are made of',
    body: `
      <p class="lede">Everything is made of something. What it is made of is its <b>material</b>.</p>
      <p>Here are ${M.MATS.length} materials: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Each one has its own <b>properties</b>. Is it hard or soft? Does it bend? Can you see through it?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: 'Five materials',
  },
  {
    kicker: '7.1 · Grade 2', title: 'Sort by property', sub: 'one test at a time',
    body: `
      <p class="lede">Scientists sort things by their properties.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Yes: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Each test sorts the same blocks a new way.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: 'Sorting five blocks',
  },
  {
    kicker: '7.2 · Grade 2', title: 'Solids and liquids', sub: 'keep your shape, or take the shape',
    body: `
      <p class="lede">A block is a <b>solid</b>. It keeps its own shape, wherever you put it.</p>
      <p>Water is a <b>liquid</b>. It takes the shape of what holds it.</p>
      <p>Pour ${M.WATER_ML} mL of water from a tall glass into a wide bowl. It looks low and wide now. But it is the same water, and the same amount.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: 'The same water, two shapes',
  },
  {
    kicker: '7.3 · Grade 2', title: 'The best material for the job', sub: 'test it',
    body: `
      <p class="lede">Which material makes the best bouncy ball? A class tests three balls.</p>
      <p>They drop each one from ${M.DROP_CM} cm. They see how high it bounces back.</p>
      <table class="data"><tr><th>ball</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>bounced (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>Rubber bounces highest. It is the best material for a bouncy ball.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: 'Three balls dropped',
  },
  {
    kicker: '7.4 · Grade 2', title: 'Small pieces, new things', sub: 'take it apart, build it again',
    body: `
      <p class="lede">Here are ${M.BLOCKS4} blocks in a tower.</p>
      <p>Take the tower apart. Use the same ${M.BLOCKS4} blocks to build a bridge.</p>
      <p>Many big things are made of small pieces. The same pieces can be built into something new.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: 'A tower becomes a bridge',
  },
  {
    kicker: '7.5 · Grade 2', title: 'Heating and cooling', sub: 'some changes go back, some do not',
    body: `
      <p class="lede">Heat can change a material. So can cooling.</p>
      <p>Warm an ice cube, and it melts into water. Cool the water, and it freezes into ice again. That change can go <b>back</b>.</p>
      <p>Cook an egg, and it turns white and firm. Cool it down, and it stays cooked. That change cannot go back.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: 'Ice and an egg, heated and cooled',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: 'Each material has its own properties.', facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: 'Yes on the left. No on the right.', facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: 'The same blocks, sorted a new way each time.', facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: 'Solids keep their own shape.', facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: 'A liquid takes the shape of what holds it.', facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? 'the bowl' : 'the glass']] },
  stick3: { text: 'Every ball is dropped from the same height.', facts: () => [['dropped from', `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `A ${b.name.toLowerCase()} ball.`, facts: () => [['dropped from', `${M.DROP_CM} cm`], ['bounced back', `${b.cm} cm`]] }])),
  blocks4: { text: 'Same pieces, new shape.', facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? 'a bridge' : 'a tower']] },
  ice5: { text: 'Melts when warm. Freezes when cold. It can go back.', facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ['ice melted', `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: 'Cooked for good. It cannot go back.', facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : 'raw or cooking']] },
};
