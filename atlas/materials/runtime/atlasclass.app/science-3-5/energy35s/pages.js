// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Energy', sub: 'motion, collisions, circuits and resources',
    body: `
      <p class="lede"><b>Energy</b> is what makes things move, light up, heat up and make sound. It is never used up: it moves from place to place and changes form.</p>
      <p>In the figure, two balls roll down two ramps and hit two paper cups. The ball let go from higher up is moving faster at the bottom, so it pushes its cup farther.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: 'Two balls, two ramps',
  },
  {
    kicker: '4.1 · Grade 4', title: 'Speed and energy', sub: 'the faster it moves, the more energy it has',
    body: `
      <p class="lede">A moving object has <b>motion energy</b>. The faster it moves, the more energy it has.</p>
      <p>A ball let go higher up a ramp is moving faster when it reaches the bottom. It has more energy to give, so it pushes the cup farther. A class tested this (made-up results):</p>
      ${rows(['let go from', 'cup slid'], M.RAMP_TEST.map(([h, d]) => [`${h} cm high`, `${d} cm`]))}
      <p>See the pattern: every ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm higher, the cup slides ${M.PER10} cm farther.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: 'Let go from 30 cm and from 10 cm',
  },
  {
    kicker: '4.2 · Grade 4', title: 'Energy in a collision', sub: 'when objects hit, energy moves and changes',
    body: `
      <p class="lede">When two objects <b>collide</b>, energy moves from one to the other.</p>
      <p>The red ball rolls and hits the blue ball. The red ball stops. The blue ball rolls away: the energy moved into it.</p>
      <p>You also hear a clack. Some of the energy turned into <b>sound</b>, and a little into <b>heat</b>. The bars count it in made-up units: the red ball had ${M.E_BEFORE}. After the hit, the blue ball has ${M.E_AFTER}, and ${M.E_LOST} went to sound and heat. None of it disappears.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: 'A ball hits a still ball',
  },
  {
    kicker: '4.3 · Grade 4', title: 'Energy on the move', sub: 'sound, light, heat and electric current',
    body: `
      <p class="lede">Energy moves from place to place. It can travel as <b>sound</b>, <b>light</b>, <b>heat</b> and <b>electric current</b>.</p>
      <p>The figure is a <b>circuit</b>: a battery, wires, a switch and a bulb in one loop. When the switch is closed, the loop is whole. Current carries energy from the battery to the bulb, and the bulb gives off light and heat.</p>
      <p>When the switch is open, the loop is broken. The current stops, and the bulb goes dark.</p>
      <p>Wires carry energy from power plants to homes in the same way.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: 'A battery, a switch and a bulb',
  },
  {
    kicker: '4.4 · Grade 4', title: 'Changing energy', sub: 'designing a device that converts energy',
    body: `
      <p class="lede">Many devices change energy from one form to another. A fan changes electrical energy into motion. A lamp changes it into light.</p>
      <p>A class designs a fan that runs on sunlight. The <b>solar panel</b> changes light into electrical energy, and the <b>motor</b> changes that into motion. Their criteria and constraint (made-up numbers):</p>
      <ul class="rules">
        <li>Criterion: the fan turns at least ${M.NEED.turns} times a minute in sunlight.</li>
        <li>Constraint: the panel costs no more than $${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'panel', 'turns a minute', 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>Only design ${M.BEST} meets the criterion and the constraint.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: 'A solar panel turns a fan',
  },
  {
    kicker: '4.5 · Grade 4', title: 'Energy resources', sub: 'renewable and nonrenewable',
    body: `
      <p class="lede">The energy we use comes from <b>natural resources</b>.</p>
      <ul class="rules">
        <li><b>Nonrenewable</b> resources run out. Oil, natural gas and coal are <b>fossil fuels</b>: they formed from ancient plants and animals over millions of years. The fuel for nuclear power plants is mined from rock.</li>
        <li><b>Renewable</b> resources are replaced naturally: sunlight, wind, moving water, and wood and other plants.</li>
      </ul>
      ${rows(['source', 'share of U.S. energy, 2023'], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>Fossil fuels gave about ${M.FOSSIL}% of the energy the country used. Burning them puts smoke and gases into the air, and digging them up changes the land. Renewable energy causes less pollution, but it also changes the land where it is built.</p>
      <p class="small">Shares from the U.S. Energy Information Administration, rounded, so they do not add to exactly 100%.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: 'Where U.S. energy came from, 2023',
  },
];

export const PLATES = {
  floor1: { text: 'A flat floor. The cups slide along it after they are hit.', facts: () => [] },
  high1: { text: `The ball let go from ${M.HIGH[0]} cm up. It is moving faster at the bottom.`, facts: s => [['speed now', `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (figure units)`]] },
  low1: { text: `The ball let go from ${M.LOW[0]} cm up. It is moving slower at the bottom.`, facts: s => [['speed now', `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (figure units)`]] },
  cupHigh1: { text: 'The cup hit by the faster ball. More energy pushes it farther.', facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: 'The cup hit by the slower ball. It slides a shorter way.', facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: 'A smooth floor. The balls roll in a straight line.', facts: () => [] },
  ballA2: { text: 'The rolling ball. It has motion energy until it hits.', facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: 'The ball that is hit. The energy moves into it, and it rolls away.', facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: 'The clack. Some energy became sound, and a little became heat.', facts: () => [['sound and heat', `${M.E_LOST} unit`]] },
  bars2: { text: 'Energy in made-up units. The total stays the same before and after.', facts: s => { const [a, b, l] = M.bars2(s.c); return [['rolling ball', String(a)], ['hit ball', String(b)], ['sound and heat', String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: 'A board that holds the circuit.', facts: () => [] },
  battery3: { text: 'The battery stores energy and pushes current around the loop.', facts: () => [] },
  wires3: { text: 'The wires: a path for the current, all the way around.', facts: () => [] },
  switch3: { text: 'The switch closes the loop or breaks it.', facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: 'The bulb. Current heats its thin wire until it glows.', facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: 'Light and heat: the energy leaving the bulb.', facts: () => [] },
  current3: { text: 'The current flows only when the loop is closed.', facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: 'The table where the class tests its fan.', facts: () => [] },
  sun4: { text: 'The Sun, the source of the light energy.', facts: () => [] },
  rays4: { text: 'Sunlight carries energy to the panel.', facts: () => [] },
  panel4: { text: 'The solar panel changes light energy into electrical energy.', facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: 'The wire carries the current to the motor.', facts: () => [] },
  motor4: { text: 'The motor changes electrical energy into motion.', facts: () => [] },
  fan4: { text: `The fan, spinning. Design ${M.BEST} turns ${best[2]} times a minute.`, facts: () => [['turns a minute', String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: 'Each bar is one source’s share of all the energy the U.S. used in 2023.', facts: () => [['from fossil fuels', `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
