// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every list comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const shapes = unit => [...unit].map(k => M.SHAPE_OF[k]).join(', ');

export const PAGES = [
  {
    kicker: 'Chapter 4', title: 'Pattern, balance and looking at art', sub: 'how artists arrange a picture, and how we talk about it',
    body: `
      <p class="lede">Artists choose where things go. They repeat some things, balance others, and make one thing stand out.</p>
      <p>Here a <b>pattern</b> grows: circle, square, circle, square. The newest piece is red.</p>
      <p>This chapter is about pattern, balance and emphasis, and then about how to look at a work of art and talk about it.</p>`,
    cam: cam('open', 38, { el: 8 }), lit: 'row0', look: {}, scene: 'open',
    fig: 'A pattern, piece by piece',
  },
  {
    kicker: '4.1 · Grades K–2', title: 'Pattern', sub: 'something that repeats',
    body: `
      <p class="lede">A <b>pattern</b> is something that repeats: a shape, a color or a line, again and again.</p>
      <p>The part that repeats is the <b>unit</b>. The blue bracket shows it.</p>
      <ul class="rules">
        <li><b>AB:</b> ${shapes('AB')}, then again.</li>
        <li><b>ABB:</b> ${shapes('ABB')}, then again.</li>
        <li><b>ABC:</b> ${shapes('ABC')}, then again.</li>
      </ul>
      <p>To find what comes next, find the unit. When it ends, it starts again. So each row goes on with a ${M.SHAPE_OF.A}.</p>`,
    cam: cam('pattern', 31, { dx: -1.1 }), lit: 'next', look: {}, scene: 'pattern',
    fig: 'Three patterns and what comes next',
  },
  {
    kicker: '4.2 · Grades 1–3', title: 'Symmetry', sub: 'two halves that match',
    body: `
      <p class="lede">A thing has <b>symmetry</b> when one half is a mirror of the other.</p>
      <p>Fold it on the <b>line of symmetry</b> and the two halves fit exactly. A butterfly, a face and a leaf are close to symmetrical.</p>
      <p>Watch the red wing unfold. It has the same shape and the same spots as the blue wing, flipped.</p>
      <p>A picture with matching halves has <b>symmetrical balance</b>. It feels calm and steady.</p>`,
    cam: cam('sym', 26), lit: 'mirror', look: {}, scene: 'sym',
    fig: 'A wing folds out to match',
  },
  {
    kicker: '4.3 · Grades 3–5', title: 'Asymmetrical and radial balance', sub: 'balance without matching halves',
    body: `
      <p class="lede">A picture can feel balanced even when its two halves are different.</p>
      <p><b>Asymmetrical balance</b> works like a seesaw. A big thing near the middle can balance a small thing far out. Here the big block weighs ${M.BIG.w} and sits ${M.BIG.d} step from the middle. The small block weighs ${M.SMALL.w}. It balances when it slides ${M.BALANCE_D} steps out.</p>
      <p><b>Radial balance</b> spreads out from a center, like the spokes of a wheel or the petals of a flower. Here ${M.PETALS} matching petals go round one center.</p>`,
    cam: cam('balance', 38, { dx: 0.2, dy: -0.6 }), lit: 'small', look: {}, scene: 'balance',
    fig: 'A seesaw and a flower',
  },
  {
    kicker: '4.4 · Grades 3–5', title: 'Emphasis', sub: 'the place your eye goes first',
    body: `
      <p class="lede"><b>Emphasis</b> makes one part of an artwork stand out. That part is the <b>focal point</b>.</p>
      <p>Here ${M.GRID[0] * M.GRID[1]} discs are alike. Then one changes color and grows. Your eye goes straight to it.</p>
      <p>Artists make a focal point by making one thing <b>different</b>: a brighter color, a bigger size, a different shape, or a place where lines lead.</p>`,
    cam: cam('emph', 28), lit: 'focal', look: {}, scene: 'emph',
    fig: 'One that is different',
  },
  {
    kicker: '4.5 · Grades K–5', title: 'Looking at art', sub: 'describe, analyze, interpret, judge',
    body: `
      <p class="lede">Talking about art takes ${M.STEPS.length} steps, one at a time.</p>
      <ol>
        ${M.STEPS.map(([k, q]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${q}</li>`).join('\n        ')}
      </ol>
      <p><b>Describe</b> only what anyone can see: a red circle, two blue hills, a small house. <b>Analyze</b> how the parts are arranged: the sun is high on the right, the hills overlap. <b>Interpret</b> what it might mean or how it feels: a quiet morning in the country.</p>
      <p>Last, <b>judge</b>, and give reasons from the work itself: “It feels calm because the shapes are simple and the lines are mostly horizontal.”</p>`,
    cam: cam('look', 32, { dy: -0.3 }), lit: 'steps', look: {}, scene: 'look',
    fig: 'Four steps of looking',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  row0: { text: 'A pattern: the same unit over and over.', facts: s => [['pieces', `${M.openShown(s.c)}`], ['unit', 'circle, square']] },
  units: { text: 'The repeating unit of each row.', facts: () => M.PATTERNS.map(u => [u, `${u.length} pieces`]) },
  next: { text: 'When the unit ends, it starts again.', facts: () => M.PATTERNS.map(u => [u, M.SHAPE_OF[M.nextOf(u)]]) },
  ...Object.fromEntries(M.PATTERNS.map(u => [u.toLowerCase(), { text: `An ${u} pattern, shown ${M.REPEATS} times.`, facts: () => [['unit', shapes(u)]] }])),
  left: { text: 'One half of a symmetrical shape.', facts: () => [['spots', '2']] },
  mirror: { text: 'The same half, flipped over the line.', facts: () => [['spots', '2'], ['matches', 'yes']] },
  line: { text: 'The line of symmetry: fold here.', facts: () => [['halves', '2']] },
  seesaw: { text: 'Level when both sides balance.', facts: s => [['tilt', Math.abs(M.tilt(s.c)) < 0.01 ? 'level' : 'leaning left']] },
  big: { text: 'Heavy, close to the middle.', facts: () => [['weight', `${M.BIG.w}`], ['steps out', `${M.BIG.d}`]] },
  small: { text: 'Light, farther out.', facts: s => [['weight', `${M.SMALL.w}`], ['steps out', M.smallD(s.c).toFixed(1)]] },
  radial: { text: 'Parts arranged around a center.', facts: () => [['petals', `${M.PETALS}`]] },
  crowd: { text: 'Many alike: none stands out.', facts: () => [['discs', `${M.GRID[0] * M.GRID[1] - 1}`]] },
  focal: { text: 'Different in color and size: the focal point.', facts: () => [['differs by', 'color, size']] },
  artwork: { text: 'A landscape to look at.', facts: () => [['parts', 'hills, house, sun']] },
  steps: { text: 'Describe, analyze, interpret, judge.', facts: s => [['now', M.STEPS[Math.max(M.stepNow(s.c), 0)][0]]] },
};
