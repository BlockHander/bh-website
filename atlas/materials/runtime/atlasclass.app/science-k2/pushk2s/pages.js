// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: 'Chapter 1', title: 'Pushes and pulls', sub: 'what makes things move',
    body: `
      <p class="lede">A cart sits still. It will not move by itself.</p>
      <p>Give it a <b>push</b>. It moves away from you.</p>
      <p>Give it a <b>pull</b>. It moves toward you.</p>
      <p>Pushes and pulls make things move. They can also stop things and turn them.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: 'A push and a pull',
  },
  {
    kicker: '1.1 · Kindergarten', title: 'Start and stop', sub: 'a push can do both',
    body: `
      <p class="lede">The ball is still. Nothing moves it.</p>
      <p>A push starts it rolling. It rolls the way the push goes.</p>
      <p>Then a push the other way stops it.</p>
      <p>A still thing stays still until a push or a pull moves it.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: 'Starting and stopping a ball',
  },
  {
    kicker: '1.2 · Kindergarten', title: 'Soft and hard', sub: 'how strong is the push?',
    body: `
      <p class="lede">Two balls get two pushes.</p>
      <p>The top ball gets a soft push. It rolls ${M.SOFT2} steps.</p>
      <p>The bottom ball gets a hard push. It rolls ${M.HARD2} steps.</p>
      <p>A harder push makes a thing go <b>faster</b> and <b>farther</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: 'A soft push and a hard push',
  },
  {
    kicker: '1.3 · Kindergarten', title: 'Turning around', sub: 'a push can change the way it goes',
    body: `
      <p class="lede">The ball rolls toward a wall.</p>
      <p>It hits the wall. The wall pushes back. Now the ball rolls the other way.</p>
      <p>A push can change the <b>direction</b> a thing moves.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: 'A ball turned around by a wall',
  },
  {
    kicker: '1.4 · Kindergarten', title: 'Bump!', sub: 'when two things touch',
    body: `
      <p class="lede">A rolling ball bumps a still block.</p>
      <p>The ball pushes the block. The block moves ${M.SLIDE4} steps.</p>
      <p>The block pushes the ball, too. The ball stops.</p>
      <p>When things bump, they push on each other.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: 'A ball bumps a block',
  },
  {
    kicker: '1.5 · Kindergarten to grade 2', title: 'Test your idea', sub: 'which ramp reaches the goal?',
    body: `
      <p class="lede">The ball must roll past the goal. The goal is ${M.GOAL5} steps away.</p>
      <p>A class tests a ramp ${H.length} times: ${H.join(', ')} blocks high. They count the steps each time.</p>
      <table class="data"><tr><th>blocks high</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>steps rolled</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>A higher ramp makes the ball go faster and farther. Only the ${H.find(M.reaches5)}-block ramp gets past the goal.</p>
      <p>Try it. Count. Then pick the idea that <b>works</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: 'A ramp tested at three heights',
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: 'You do the pushing and the pulling.', facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: 'The cart moves only when it is pushed or pulled.', facts: s => [['steps from start', `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: 'A push moves it away. A pull moves it toward you.', facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: 'Still until pushed. Rolling until pushed again.', facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: 'This push starts the ball rolling.', facts: () => [['push', 'the way it rolls']] },
  stop1: { text: 'This push goes against the roll. It stops the ball.', facts: () => [['push', 'the other way'], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: 'A soft push: slow and not far.', facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: 'A hard push: fast and far.', facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: 'The same ball, going out and coming back.', facts: s => [['going', M.goingOut3(s.c) ? 'toward the wall' : 'back']] },
  wall3: { text: 'The wall pushes back and turns the ball around.', facts: () => [['steps to the wall', `${M.WALL3}`]] },
  ball4: { text: 'The rolling ball pushes the block, and stops.', facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: 'The bump pushes the still block. It moves.', facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: 'Higher ramp, faster ball.', facts: s => [['blocks high', `${H[M.trial5(s.c)]}`], ['steps rolled', `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: 'Let go from the top each time. No push.', facts: s => [['steps rolled', `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `The ball must roll past ${M.GOAL5} steps.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? 'past it' : 'short']) },
};
